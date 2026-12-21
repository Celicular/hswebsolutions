import { NextResponse } from "next/server";
import { withTransaction } from "../db";
const sendDiscordDM = require("../../utils/sendDiscordDM");

const VALID_APPROACHES = new Set([
  "portfolio",
  "blog",
  "ecommerce",
  "business",
  "saas",
  "nonprofit",
  "educational",
  "other",
]);

export async function POST(request) {
  try {
    let formData;
    try {
      formData = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request format" },
        { status: 400 }
      );
    }

    for (const field of ["name", "email"]) {
      if (!formData[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const approach = VALID_APPROACHES.has(formData.websiteDesignApproach)
      ? formData.websiteDesignApproach
      : "business";

    const submissionId = await withTransaction(async (run) => {
      const inserted = await run(
        `
          INSERT INTO estimate_submissions (
            name, business_name, email, phone, old_website,
            website_design_approach, page_count, mobile_first,
            website_description, convert_old_website,
            backend, database_type, delivery_timeframe,
            budget, timeline, additional_info
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
          RETURNING id
        `,
        [
          formData.name,
          formData.businessName || null,
          formData.email,
          formData.phone || null,
          formData.oldWebsite || null,
          approach,
          formData.pageCount || "",
          Boolean(formData.mobileFirst),
          formData.websiteDescription || "",
          Boolean(formData.convertOldWebsite),
          formData.backend || "",
          formData.database || "",
          formData.deliveryTimeframe || "",
          formData.budget || "",
          formData.timeline || "",
          formData.additionalInfo || null,
        ]
      );

      const newId = inserted.insertId;

      if (Array.isArray(formData.socialHandles)) {
        for (const handle of formData.socialHandles) {
          if (handle && handle.platform && handle.handle) {
            await run(
              "INSERT INTO social_handles (estimate_id, platform, handle) VALUES ($1, $2, $3)",
              [newId, handle.platform, handle.handle]
            );
          }
        }
      }

      if (Array.isArray(formData.frontendStack)) {
        const cleanTechs = formData.frontendStack.filter(Boolean).map((t) => String(t).toLowerCase());
        if (cleanTechs.length > 0) {
          const allTechnologies = await run(
            "SELECT id, tech_name FROM frontend_technologies WHERE LOWER(tech_name) = ANY($1::text[])",
            [cleanTechs]
          );
          const insertedIds = new Set();
          for (const tech of allTechnologies) {
            if (!insertedIds.has(tech.id)) {
              insertedIds.add(tech.id);
              await run(
                "INSERT INTO submission_frontend (submission_id, tech_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
                [newId, tech.id]
              );
            }
          }
        }
      }

      if (Array.isArray(formData.integrations)) {
        const cleanIntegs = formData.integrations.filter(Boolean).map((i) => String(i).toLowerCase());
        if (cleanIntegs.length > 0) {
          const integrationResults = await run(
            "SELECT id, integration_name FROM integrations WHERE LOWER(integration_name) = ANY($1::text[])",
            [cleanIntegs]
          );
          const insertedIds = new Set();
          for (const integ of integrationResults) {
            if (!insertedIds.has(integ.id)) {
              insertedIds.add(integ.id);
              await run(
                "INSERT INTO submission_integrations (submission_id, integration_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
                [newId, integ.id]
              );
            }
          }
        }
      }

      if (formData.paymentGateway && typeof formData.paymentGateway === "object") {
        await run(
          "INSERT INTO payment_gateway_options (estimate_id, enabled, gateway) VALUES ($1, $2, $3)",
          [
            newId,
            Boolean(formData.paymentGateway.enabled),
            formData.paymentGateway.enabled && formData.paymentGateway.gateway
              ? formData.paymentGateway.gateway
              : null,
          ]
        );
      }

      if (formData.googleAds && typeof formData.googleAds === "object") {
        await run(
          `
            INSERT INTO google_ads_info (
              estimate_id, run_ads, budget, keywords, campaign_type,
              location_targeting, has_account, need_management
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
          `,
          [
            newId,
            Boolean(formData.googleAds.runAds),
            formData.googleAds.budget || null,
            formData.googleAds.keywords || null,
            formData.googleAds.campaignType || null,
            formData.googleAds.locationTargeting || null,
            Boolean(formData.googleAds.hasAccount),
            Boolean(formData.googleAds.needManagement),
          ]
        );
      }

      return newId;
    });

    sendDiscordDM(
      `New estimate from ${formData.name} (${formData.email})!\nCheck: ${
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
      }/admin/`
    ).catch((err) => {
      console.error("Failed to send DM:", err);
    });

    return NextResponse.json({
      success: true,
      message: "Estimate request received successfully",
      submissionId,
    });
  } catch (error) {
    console.error("Error processing estimate form submission:", error);
    return NextResponse.json(
      {
        success: false,
        message: "There was an error processing your request",
        error: process.env.NODE_ENV === "development" ? error.message : "Internal server error",
      },
      { status: 500 }
    );
  }
}
