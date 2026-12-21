import { NextResponse } from "next/server";
import crypto from "crypto";
import { withTransaction } from "../../../lib/db";
import { logProposalAction } from "../../../lib/proposal-utils-server";

export async function POST(request) {
  try {
    const { orderId, paymentId, signature, proposalId, milestoneId, amount } =
      await request.json();

    if (!orderId || !paymentId || !signature || !proposalId || !amount) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const parsedAmount = parseFloat(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const body = `${orderId}|${paymentId}`;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== signature) {
      console.error("Signature verification failed for proposal:", proposalId);
      return NextResponse.json(
        { error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    const result = await withTransaction(async (run) => {
      const proposals = await run(
        "SELECT proposal_id, total_amount, milestones FROM proposals WHERE proposal_id = $1 FOR UPDATE",
        [proposalId]
      );

      if (proposals.length === 0) {
        return { error: "Proposal not found", status: 404 };
      }

      const proposal = proposals[0];
      let milestones = proposal.milestones;
      if (typeof milestones === "string") milestones = JSON.parse(milestones);
      milestones = Array.isArray(milestones) ? milestones : [];

      if (milestoneId) {
        const milestone = milestones.find((m) => m.id == milestoneId);
        if (!milestone) {
          return { error: "Milestone not found", status: 404 };
        }
        if (Math.abs(parseFloat(milestone.amount) - parsedAmount) > 0.01) {
          return { error: "Amount mismatch with milestone", status: 400 };
        }
      } else if (Math.abs(parseFloat(proposal.total_amount) - parsedAmount) > 0.01) {
        return { error: "Amount mismatch with proposal total", status: 400 };
      }

      const existingPayment = await run(
        "SELECT id FROM proposal_payments WHERE razorpay_payment_id = $1 LIMIT 1",
        [paymentId]
      );
      if (existingPayment.length > 0) {
        return { error: "Payment already processed", status: 409 };
      }

      const timestamp = new Date().toISOString();

      await run(
        `
          INSERT INTO proposal_payments (
            proposal_id, milestone_id, razorpay_order_id, razorpay_payment_id, amount,
            status, payment_method, payment_date, payment_type
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `,
        [
          proposalId,
          milestoneId || null,
          orderId,
          paymentId,
          parsedAmount,
          "completed",
          "razorpay",
          timestamp,
          milestoneId ? "milestone" : "full",
        ]
      );

      const updatedMilestones = milestoneId
        ? milestones.map((m) =>
            m.id == milestoneId
              ? { ...m, isPaid: true, paymentDate: timestamp, razorpayPaymentId: paymentId }
              : m
          )
        : milestones.map((m) => ({
            ...m,
            isPaid: true,
            paymentDate: timestamp,
            razorpayPaymentId: paymentId,
          }));

      await run(
        "UPDATE proposals SET milestones = $1::jsonb, updated_at = NOW() WHERE proposal_id = $2",
        [JSON.stringify(updatedMilestones), proposalId]
      );

      const paymentsQuery = await run(
        `
          SELECT COALESCE(SUM(amount), 0) AS total_paid
          FROM proposal_payments
          WHERE proposal_id = $1 AND status = 'completed'
        `,
        [proposalId]
      );

      const totalAmount = parseFloat(proposal.total_amount || 0);
      const totalPaid = parseFloat(paymentsQuery[0]?.total_paid || 0);
      const newStatus = totalPaid >= totalAmount ? "fully_paid" : "partially_paid";

      await run(
        "UPDATE proposals SET payment_status = $1, updated_at = NOW() WHERE proposal_id = $2",
        [newStatus, proposalId]
      );

      return { ok: true, newStatus };
    });

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    await logProposalAction(proposalId, `payment_received_${milestoneId || "full"}`, null);

    return NextResponse.json(
      {
        success: true,
        message: "Payment verified and recorded successfully",
        proposal_id: proposalId,
        payment_status: result.newStatus,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Payment verification error:", error.message);
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 }
    );
  }
}
