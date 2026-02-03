const AWS = require("aws-sdk");
const { randomUUID } = require("crypto");
const { buildFeedbackItem, validatePayload } = require("./feedback");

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
    const missingFields = validatePayload(payload);
    if (missingFields.length > 0) {
      return buildResponse(400, {
        message: `Missing required fields: ${missingFields.join(", ")}`,
      });
    }

    const item = buildFeedbackItem(payload, randomUUID());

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
