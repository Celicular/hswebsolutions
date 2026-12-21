import { NextResponse } from "next/server";
import Razorpay from "razorpay";

function getRazorpay() {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key_id || !key_secret) {
    throw new Error("Razorpay environment variables are not configured");
  }
  return new Razorpay({ key_id, key_secret });
}

export async function POST(request) {
  try {
    const { amount, currency, proposalId, description } = await request.json();

    if (!amount || !proposalId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const parsedAmount = parseFloat(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    if (!/^PROP\d{4}$/.test(proposalId)) {
      return NextResponse.json(
        { error: "Invalid proposal ID format" },
        { status: 400 }
      );
    }

    const razorpay = getRazorpay();
    const order = await razorpay.orders.create({
      amount: Math.round(parsedAmount * 100),
      currency: currency || "INR",
      receipt: `proposal_${proposalId}_${Date.now()}`,
      description: description || `Payment for Proposal ${proposalId}`,
      notes: {
        proposal_id: proposalId,
      },
    });

    return NextResponse.json(
      {
        success: true,
        order: {
          id: order.id,
          amount: order.amount,
          currency: order.currency,
          status: order.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Razorpay order creation error:", error.message);
    return NextResponse.json(
      { error: "Failed to create payment order" },
      { status: 500 }
    );
  }
}
