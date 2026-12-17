# Shopme: globally delivered static e-commerce site on AWS

A static online shop served worldwide through CloudFront from private S3 buckets, with a custom domain, AWS WAF, monitoring and disaster-recovery buckets in a second region. All infrastructure is in CloudFormation.

## Architecture

![Architecture diagram](docs/architecture.png)

*Diagram generated as code with the Python [diagrams](https://diagrams.mingrammer.com/) library.*

| Concern | Implementation |
| --- | --- |
| Delivery | CloudFront with a custom domain and ACM certificate; `/images/*` routed to a separate images bucket |
| Security | Buckets block all public access; CloudFront reads them through Origin Access Control. AWS WAF with the AWS managed SQL-injection rule set |
| Monitoring | CloudWatch dashboard for the distribution |
| Resilience | S3 cross-region replication into private, versioned disaster-recovery buckets in a secondary region |
| Cost | CloudFront Price Class 100 (cheapest edge locations) |

## Design decisions

- **S3 is never public.** All traffic goes through CloudFront over HTTPS, which also gives caching and WAF protection.
- **Website and images in separate buckets**, each with its own Origin Access Control, so they can have different lifecycles and permissions.
- **Certificate and WAF are deployed to us-east-1**, because CloudFront only accepts certificates and CloudFront-scoped web ACLs from that region.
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

## Clean up

Empty the S3 buckets (including all object versions), then delete the main stack, the us-east-1 stack and finally the DR stack.
