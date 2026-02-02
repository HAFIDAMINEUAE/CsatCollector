const AWS = require("aws-sdk");
const { randomUUID } = require("crypto");

const dynamo = new AWS.DynamoDB.DocumentClient();

const buildResponse = (statusCode, body) => ({
  statusCode,
  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
  },
  body: JSON.stringify(body),
});

exports.submitFeedback = async (event) => {
  try {
    if (!event.body) {
      return buildResponse(400, { message: "Missing request body" });
    }

    const payload = JSON.parse(event.body);
    const requiredFields = [
      "projectId",
      "customerName",
      "email",
      "rating",
      "deliveryQuality",
      "submittedAt",
    ];

    const missingFields = requiredFields.filter((field) => !payload[field]);
    if (missingFields.length) {
      return buildResponse(400, {
        message: `Missing required fields: ${missingFields.join(", ")}`,
      });
    }

    const item = {
      feedbackId: randomUUID(),
      projectId: payload.projectId,
      customerName: payload.customerName,
      email: payload.email,
      customerName: payload.customerName || "Anonymous",
      email: payload.email || null,
      rating: payload.rating,
      deliveryQuality: payload.deliveryQuality,
      comment: payload.comment || "",
      followUp: Boolean(payload.followUp),
      submittedAt: payload.submittedAt,
      createdAt: new Date().toISOString(),
    };

    await dynamo
      .put({
        TableName: process.env.TABLE_NAME,
        Item: item,
      })
      .promise();

    return buildResponse(201, { message: "Feedback stored", id: item.feedbackId });
  } catch (error) {
    console.error("Submission error", error);
    return buildResponse(500, { message: "Internal server error" });
  }
};
