# RapidAPI Publishing Guide

## API Information for RapidAPI

### Basic Info

- **API Name**: GitHub Bounty API
- **Summary**: Search GitHub for open bounty, help-wanted and good-first-issue issues. Find paid coding opportunities and contribute to open source.
- **Category**: Search
- **Tags**: github, bounty, issues, open source, jobs, programming
- **Version**: 1.0.0

### Endpoints

#### 1. Search Bounties

- **Method**: `GET`
- **Endpoint**: `/api/search`
- **Description**: Search for open bounty issues on GitHub with filtering options

**Query Parameters**:

| Name | Type | Required | Description | Default |
|------|------|----------|-------------|---------|
| q | string | No | Search keyword (e.g. javascript, python, bug) | - |
| labels | string | No | Comma-separated labels to filter | `bounty,help-wanted,good-first-issue,hacktoberfest` |
| sort | string | No | Sort field | `updated` |
| order | string | No | Sort order (`asc`/`desc`) | `desc` |
| per_page | integer | No | Results per page (1-100) | `30` |
| page | integer | No | Page number | `1` |

**Example Request**:
```
https://your-render-url.onrender.com/api/search?q=javascript&labels=bounty,good-first-issue
```

#### 2. Get Common Labels

- **Method**: `GET`
- **Endpoint**: `/api/labels`
- **Description**: Get list of common bounty labels for reference

#### 3. Get Popular Languages

- **Method**: `GET`
- **Endpoint**: `/api/languages`
- **Description**: Get list of popular programming languages for filtering

### Pricing Plans

Suggested pricing structure for RapidAPI:

| Plan | Price | Requests/Month | Rate Limit |
|------|-------|---------------|------------|
| Free | $0 | 100 | 10/day |
| Basic | $5/month | 1000 | 100/day |
| Pro | $15/month | 5000 | 500/day |
| Unlimited | $30/month | Unlimited | Unlimited |

### Testing

- Use the RapidAPI testing console to test all endpoints
- Test with different keywords and labels
- Verify pagination works correctly

### Publishing

1. After configuring all endpoints, click "Save"
2. Click "Publish" to make your API public
3. Share your RapidAPI link on social media, GitHub, etc.

## Monetization Tips

- Keep the base tier free to attract users
- Add reasonable pricing for higher usage
- GitHub Bounty API is useful for:
  - Developers looking for their first open source contribution
  - People searching for paid bounties
  - Aggregators collecting bounty listings
  - Career platforms showing opportunities
