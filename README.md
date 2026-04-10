# GitHub Bounty API

🌐 A simple REST API to search for bounty and help-wanted issues on GitHub.

## Features

- 🔍 Search bounty issues by keyword
- 🏷️ Filter by labels (bounty, help-wanted, good-first-issue, etc.)
- 📊 Sort by created date, updated date, or comment count
- 🔢 Pagination support
- 🚀 Ready to deploy on Render
- 📚 Ready to publish on RapidAPI

## API Endpoints

### `GET /`
API information and documentation.

### `GET /api/search`
Search for open bounty issues on GitHub.

**Query Parameters:**
- `q` (optional) - Search keyword
- `labels` (optional) - Comma-separated labels to filter
  - Default: `bounty,help-wanted,good-first-issue,hacktoberfest`
- `sort` (optional) - Sort field: `created`, `updated`, `comments`
  - Default: `updated`
- `order` (optional) - Sort order: `asc`, `desc`
  - Default: `desc`
- `per_page` (optional) - Results per page (1-100)
  - Default: `30`
- `page` (optional) - Page number
  - Default: `1`

**Example:**
```
GET /api/search?q=javascript&labels=bounty,good-first-issue&sort=updated
```

**Response:**
```json
{
  "success": true,
  "total_count": 1234,
  "incomplete_results": false,
  "page": 1,
  "per_page": 30,
  "query": "javascript",
  "labels": ["bounty", "good-first-issue"],
  "items": [
    {
      "id": 12345,
      "number": 678,
      "title": "Fix bug in...",
      "url": "https://github.com/...",
      "state": "open",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-02T00:00:00Z",
      "labels": ["bounty", "bug"],
      "user": {
        "login": "username",
        "url": "https://github.com/username"
      },
      "repository": "repo-name",
      "body": "...issue description preview...",
      "comments": 5
    }
  ]
}
```

### `GET /api/labels`
Get list of common bounty labels for reference.

### `GET /api/languages`
Get list of popular programming languages for filtering.

### `GET /health`
Health check endpoint for Render.

## Local Development

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env and add your GitHub token (optional but recommended)
```

### 3. Run server
```bash
npm run dev
```

Server will start on `http://localhost:3000`

## Deploy to Render

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: GitHub Bounty API"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Connect to Render
1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `github-bounty-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variable:
   - `GITHUB_TOKEN` (optional but recommended)
6. Click "Create Web Service"

Render will automatically deploy and give you a URL like `https://github-bounty-api.onrender.com`

## Publish to RapidAPI

### 1. Create RapidAPI account
Go to [RapidAPI.com](https://rapidapi.com/) and sign up/login.

### 2. Add new API
1. Go to "My Apps" → "Add API Project"
2. Fill in:
   - **API Name**: GitHub Bounty API
   - **Description**: Search GitHub for open bounty and help-wanted issues
   - **Category**: Search
   - **Version**: 1.0.0

### 3. Configure base URL
Set base URL to your Render deployment:
```
https://github-bounty-api.onrender.com
```

### 4. Define endpoints
Add the endpoints as documented above and define the query parameters.

### 5. Publish
Click "Publish" to make your API live on RapidAPI.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GITHUB_TOKEN` | GitHub Personal Access Token (increases rate limit from 60/h to 5000/h) | No |
| `PORT` | Server port | No (default 3000) |

## Rate Limits

- Without GitHub token: 60 requests/hour (GitHub API limit for unauthenticated)
- With GitHub token: 5000 requests/hour

## License

MIT
