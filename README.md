# CSAT Collector

Responsive customer satisfaction survey for delivery projects with an AWS-backed
serverless API and DynamoDB storage (free-tier eligible).

## Architecture

- **Frontend:** Static responsive survey UI hosted on S3 + CloudFront.
- **API:** Amazon API Gateway + AWS Lambda.
- **Database:** Amazon DynamoDB (on-demand billing, free tier eligible).

## Frontend setup

1. Open `frontend/config.js` and replace the API URL with your deployed API
   Gateway endpoint.
2. Serve the frontend locally:

```bash
cd frontend
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Backend deployment (AWS SAM)

1. Install the [AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html).
2. Deploy from the `backend` directory:

```bash
cd backend
sam build
sam deploy --guided
```

3. Copy the `ApiUrl` output into `frontend/config.js`.

## Notes

- DynamoDB uses on-demand billing to stay within the AWS free tier for low
  traffic usage.
- CORS is enabled for the feedback endpoint.
