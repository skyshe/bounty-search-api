const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// GitHub search for bounty issues
async function searchGitHubBounties(query, labels, sort = 'updated', order = 'desc', perPage = 30, page = 1) {
  let searchQuery = query || '';
  
  // Add bounty-related labels by default if none specified
  if (labels && labels.length > 0) {
    searchQuery += ` label:${labels.join(' label:')}`;
  } else {
    // Common bounty labels
    const defaultLabels = ['bounty', 'help-wanted', 'good-first-issue', 'hacktoberfest'];
    searchQuery += ` label:${defaultLabels.join(' label:')}`;
  }
  
  searchQuery += ' is:issue is:open';
  
  const url = `https://api.github.com/search/issues?q=${encodeURIComponent(searchQuery)}&sort=${sort}&order=${order}&per_page=${perPage}&page=${page}`;
  
  const headers = {
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'GitHub-Bounty-API'
  };
  
  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
  }
  
  const response = await axios.get(url, { headers });
  return response.data;
}

// Format issue response for cleaner output
function formatIssue(issue) {
  return {
    id: issue.id,
    number: issue.number,
    title: issue.title,
    url: issue.html_url,
    state: issue.state,
    created_at: issue.created_at,
    updated_at: issue.updated_at,
    labels: issue.labels.map(l => l.name),
    user: {
      login: issue.user.login,
      url: issue.user.html_url
    },
    repository: issue.repository_url ? issue.repository_url.split('/').pop() : null,
    body: issue.body ? issue.body.substring(0, 500) + (issue.body.length > 500 ? '...' : '') : '',
    comments: issue.comments,
    html_url: issue.html_url
  };
}

/**
 * @route GET /api/search
 * @description Search for bounty issues on GitHub
 * @query {string} q - Search keyword (optional)
 * @query {string} labels - Comma-separated labels (optional, default: bounty,help-wanted,good-first-issue,hacktoberfest)
 * @query {string} sort - Sort field (created,updated,comments) (default: updated)
 * @query {string} order - Sort order (asc,desc) (default: desc)
 * @query {number} per_page - Results per page (1-100, default: 30)
 * @query {number} page - Page number (default: 1)
 * @returns {object} Search results with formatted issues
 */
app.get('/api/search', async (req, res) => {
  try {
    const { 
      q = '', 
      labels = '', 
      sort = 'updated', 
      order = 'desc', 
      per_page = 30, 
      page = 1 
    } = req.query;
    
    const labelArray = labels ? labels.split(',').map(l => l.trim()).filter(l => l) : [];
    const result = await searchGitHubBounties(q, labelArray, sort, order, parseInt(per_page), parseInt(page));
    
    const formattedIssues = result.items.map(formatIssue);
    
    res.json({
      success: true,
      total_count: result.total_count,
      incomplete_results: result.incomplete_results,
      page: parseInt(page),
      per_page: parseInt(per_page),
      query: q,
      labels: labelArray,
      items: formattedIssues
    });
  } catch (error) {
    console.error('Search error:', error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data?.message || error.message
    });
  }
});

/**
 * @route GET /api/labels
 * @description Get common bounty labels for reference
 * @returns {object} List of common bounty labels
 */
app.get('/api/labels', (req, res) => {
  const commonLabels = [
    { label: 'bounty', description: 'General bounty issues' },
    { label: 'help-wanted', description: 'Issues looking for contributors' },
    { label: 'good-first-issue', description: 'Good for first-time contributors' },
    { label: 'hacktoberfest', description: 'Hacktoberfest participation' },
    { label: 'bug', description: 'Bug reports that may have bounties' },
    { label: 'enhancement', description: 'Feature enhancement requests' },
    { label: 'beginner-friendly', description: 'Beginner-friendly issues' },
    { label: 'difficulty: easy', description: 'Easy difficulty' },
    { label: 'difficulty: medium', description: 'Medium difficulty' },
    { label: 'difficulty: hard', description: 'Hard difficulty' }
  ];
  
  res.json({
    success: true,
    common_bounty_labels: commonLabels
  });
});

/**
 * @route GET /api/languages
 * @description List popular programming languages for filtering
 * @returns {object} List of popular languages
 */
app.get('/api/languages', (req, res) => {
  const languages = [
    'javascript', 'python', 'typescript', 'java', 'go', 'rust', 
    'c++', 'c#', 'php', 'ruby', 'swift', 'kotlin', 'dart', 
    'html', 'css', 'dockerfile', 'shell', 'bash'
  ];
  
  res.json({
    success: true,
    popular_languages: languages
  });
});

/**
 * @route GET /
 * @description API info and documentation
 */
app.get('/', (req, res) => {
  res.json({
    name: 'GitHub Bounty API',
    version: '1.0.0',
    description: 'Search GitHub for open bounty and help-wanted issues',
    endpoints: {
      '/api/search': 'Search for bounty issues (accepts query params: q, labels, sort, order, per_page, page)',
      '/api/labels': 'Get common bounty label list',
      '/api/languages': 'Get popular programming languages list'
    },
    author: 'dahuang',
    repository: 'https://github.com/your-username/github-bounty-api',
    documentation: 'https://rapidapi.com/...'
  });
});

// Health check endpoint for Render
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`GitHub Bounty API server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Search endpoint: http://localhost:${PORT}/api/search?q=javascript`);
});
