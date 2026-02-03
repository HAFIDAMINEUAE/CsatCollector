const buildFeedbackItem = (payload, feedbackId) => ({
  feedbackId,
  projectId: payload.projectId,
  customerName: payload.customerName || "Anonymous",
  email: payload.email || null,
  rating: Number(payload.rating),
  deliveryQuality: payload.deliveryQuality,
  comment: payload.comment || "",
  followUp: Boolean(payload.followUp),
  submittedAt: payload.submittedAt,
  createdAt: new Date().toISOString(),
});

const validatePayload = (payload) => {
  const requiredFields = [
    "projectId",
    "customerName",
    "email",
    "rating",
    "deliveryQuality",
    "submittedAt",
  ];

  return requiredFields.filter((field) => !payload[field]);
};

module.exports = {
  buildFeedbackItem,
  validatePayload,
};
