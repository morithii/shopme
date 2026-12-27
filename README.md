# Shopme: globally delivered static e-commerce site on AWS

A static online shop served worldwide through CloudFront from private S3 buckets, with a custom domain, optional AWS WAF, monitoring, storage lifecycle rules and cross-region disaster recovery. Infrastructure is in CloudFormation, and every push to `main` deploys automatically from GitHub Actions through OIDC.

## Architecture

![Architecture diagram](docs/architecture.png)

*Solid arrows are direct requests, dashed arrows happen in the background, and dotted arrows are lookups.*

| Concern | Implementation |
| --- | --- |
| Delivery | CloudFront with a custom domain and ACM certificate; `/images/*` routed to a separate images bucket |
| Security | Buckets block all public access; CloudFront reads them through Origin Access Control. AWS WAF (AWS managed SQL-injection rule set) can be attached by passing a web ACL ARN |
| Monitoring | CloudWatch dashboard for the distribution |
| Resilience | S3 cross-region replication into private, versioned disaster-recovery buckets in a secondary region |
| Storage cost | Product images move to S3 Standard-IA after 60 days and Glacier after 180 days |
| Uploads | S3 Transfer Acceleration enabled on both buckets |
| Delivery pipeline | GitHub Actions assumes an IAM role through OIDC, syncs the site to S3 and invalidates the CloudFront cache |
| Cost | CloudFront Price Class 100 (cheapest edge locations) |

## Design decisions

- **S3 is never public.** All traffic goes through CloudFront over HTTPS, which also gives caching and WAF protection.
- **Website and images in separate buckets**, each with its own Origin Access Control, so they can have different lifecycles and permissions.
- **Certificate and WAF are deployed to us-east-1**, because CloudFront only accepts certificates and CloudFront-scoped web ACLs from that region.
- **WAF is optional.** The template only attaches a web ACL when one is passed in, so the site can run without WAF's monthly cost and add it when the risk justifies it.
- **One wildcard invalidation per deploy.** The pipeline invalidates `/*`, which counts as a single invalidation path, so deploys stay inside CloudFront's free monthly allowance.
- **Custom error page** (`error.html`) instead of S3's default error response.

## How it evolved

The templates show the build-up step by step:

| Template | Adds |
| --- | --- |
| `template.yaml` / `shopme-cloudfront.yaml` | Private S3 bucket behind CloudFront with OAC |
| `shopme-acm-certificate.yaml` | ACM certificate for the custom domain (us-east-1) |
| `shopme-us-east1-cert-and-waf.yaml` | Certificate plus WAF web ACL (us-east-1) |
| `shopme-cloudfront-with-waf.yaml` | Custom domain and WAF attached to the distribution |
| `shopme-cloudfront-with-dashboard.yaml` | Separate images bucket and a CloudWatch dashboard |
| `shopme-dr-buckets.yaml` | Versioned disaster-recovery buckets in a second region |

## Deploy

1. Deploy `shopme-dr-buckets.yaml` in the **secondary region** (the replication targets).
2. Deploy `shopme-us-east1-cert-and-waf.yaml` in **us-east-1** and validate the certificate through DNS.
3. Deploy `shopme-cloudfront-with-dashboard.yaml` in your main region, passing the DR bucket ARNs, certificate ARN, web ACL ARN and domain name.
4. Upload `index.html`, `error.html`, `styles.css`, `script.js` and `images/` to the buckets.
5. Point your domain's DNS at the CloudFront distribution.

## Automatic deploys

Pushing to `main` runs `.github/workflows/deploy.yml`, which uploads `index.html`, `error.html`, `styles.css` and `script.js` and clears the CloudFront cache. It reads `AWS_ROLE_ARN`, `AWS_REGION`, `S3_BUCKET_NAME` and `CLOUDFRONT_DISTRIBUTION_ID` from repository variables.

## Clean up

Empty the S3 buckets (including all object versions), then delete the main stack, the us-east-1 stack and finally the DR stack.
