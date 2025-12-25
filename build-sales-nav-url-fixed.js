// Fixed n8n Node: Build Sales Navigator URL
// This preserves your complete original Boolean search job titles

const company = $input.item.json.company;
const companyWebsite = $input.item.json.companyWebsite || '';

let companyDomain = '';
if (companyWebsite) {
  try {
    const url = new URL(companyWebsite);
    companyDomain = url.hostname.replace('www.', '');
  } catch (e) {
    companyDomain = companyWebsite.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').replace('www.', '');
  }
}

// Complete keyword lists from your original URL
const recruitingKeywords = [
  "talent acquisition manager",
  "talent acquisition specialist",
  "talent acquisition partner",
  "talent acquisition lead",
  "talent acquisition coordinator",
  "senior recruiter",
  "lead recruiter",
  "technical recruiter",
  "engineering recruiter",
  "recruiting manager",
  "recruiting lead",
  "recruiting specialist",
  "recruiting coordinator",
  "head of talent acquisition",
  "head of talent",
  "head of recruiting",
  "head of people",
  "head of hr",
  "head of human resources",
  "vp talent",
  "vp talent acquisition",
  "vp people",
  "vp human resources",
  "vp hr",
  "director of recruiting",
  "director of talent acquisition",
  "director talent",
  "director hr",
  "director human resources",
  "director of people",
  "chief people officer",
  "chief human resources officer",
  "people partner",
  "people operations manager",
  "people ops",
  "hr business partner",
  "hrbp",
  "hr manager",
  "hr director",
  "senior hr",
  "talent partner",
  "recruitment manager",
  "recruitment lead",
  "employer brand manager",
  "employer branding",
  "recruiter",
  "recruiting",
  "recruitment"
];

const marketingKeywords = [
  "director of marketing",
  "director marketing",
  "marketing director",
  "vp marketing",
  "vp of marketing",
  "vice president marketing",
  "head of marketing",
  "head of brand",
  "head of growth marketing",
  "cmo",
  "chief marketing officer",
  "director growth",
  "director of growth",
  "growth director",
  "vp growth",
  "vp of growth",
  "vice president growth",
  "head of growth",
  "director partnerships",
  "director of partnerships",
  "partnerships director",
  "vp partnerships",
  "vp of partnerships",
  "vice president partnerships",
  "head of partnerships",
  "director product marketing",
  "director of product marketing",
  "product marketing director",
  "vp product marketing",
  "vp of product marketing",
  "vice president product marketing",
  "head of product marketing",
  "director brand marketing",
  "brand marketing director",
  "director performance marketing",
  "performance marketing director",
  "director demand generation",
  "demand generation director",
  "director influencer marketing",
  "influencer marketing director",
  "head of influencer marketing",
  "vp influencer marketing",
  "director creator partnerships",
  "creator partnerships director",
  "head of creator partnerships",
  "director community",
  "community director",
  "head of community",
  "director social media",
  "social media director",
  "head of social",
  "director content marketing",
  "content marketing director",
  "head of content"
];

// Build title query with proper quote wrapping
const recruitingQuery = recruitingKeywords.map(k => '"' + k + '"').join(" OR ");
const marketingQuery = marketingKeywords.map(k => '"' + k + '"').join(" OR ");
const titleQuery = '(' + recruitingQuery + ') OR (' + marketingQuery + ')';

// Encode the title query once - this will be double-encoded in final URL
const titleQueryEncoded = encodeURIComponent(titleQuery);

// Build base URL and generate random search ID
const baseUrl = "https://www.linkedin.com/sales/search/people";
const searchId = Math.floor(Math.random() * 9000000000) + 1000000000;

// Build filters array
const filters = [];

// Company filter (simple text-based - LinkedIn will match it)
filters.push('(type:CURRENT_COMPANY,values:List((text:' + encodeURIComponent(company) + ',selectionType:INCLUDED)))');

// Function exclusions (pre-encoded spaces)
const excludedFunctions = [
  '(id:8,text:Engineering,selectionType:EXCLUDED)',
  '(id:13,text:Information%20Technology,selectionType:EXCLUDED)',
  '(id:10,text:Finance,selectionType:EXCLUDED)',
  '(id:11,text:Healthcare%20Services,selectionType:EXCLUDED)',
  '(id:14,text:Legal,selectionType:EXCLUDED)',
  '(id:17,text:Military%20and%20Protective%20Services,selectionType:EXCLUDED)',
  '(id:22,text:Quality%20Assurance,selectionType:EXCLUDED)',
  '(id:3,text:Arts%20and%20Design,selectionType:EXCLUDED)',
  '(id:1,text:Accounting,selectionType:EXCLUDED)',
  '(id:21,text:Purchasing,selectionType:EXCLUDED)',
  '(id:2,text:Administrative,selectionType:EXCLUDED)'
];
filters.push('(type:FUNCTION,values:List(' + excludedFunctions.join(',') + '))');

// Seniority levels (pre-encoded spaces and special chars)
const seniorityLevels = [
  '(id:220,text:Director,selectionType:INCLUDED)',
  '(id:210,text:Experienced%20Manager,selectionType:INCLUDED)',
  '(id:320,text:Owner%20%2F%20Partner,selectionType:INCLUDED)',
  '(id:310,text:CXO,selectionType:INCLUDED)',
  '(id:300,text:Vice%20President,selectionType:INCLUDED)',
  '(id:130,text:Strategic,selectionType:INCLUDED)',
  '(id:120,text:Senior,selectionType:INCLUDED)'
];
filters.push('(type:SENIORITY_LEVEL,values:List(' + seniorityLevels.join(',') + '))');

// Title filter with encoded Boolean search query
filters.push('(type:CURRENT_TITLE,values:List((text:' + titleQueryEncoded + ',selectionType:INCLUDED)))');

// Construct final query
const filtersString = filters.join(',');
const sessionId = Date.now().toString();
const query = '(recentSearchParam:(id:' + searchId + ',doLogHistory:true),filters:List(' + filtersString + '))';

// Build final URL with double-encoded query
const searchUrl = baseUrl + '#query=' + encodeURIComponent(query) + '&sessionId=' + sessionId + '&viewAllFilters=true';

// Debug logging
console.log('\n=== SALES NAVIGATOR URL BUILDER ===');
console.log('Company:', company);
console.log('Title Query Length:', titleQuery.length, 'chars');
console.log('\n=== GENERATED URL ===');
console.log(searchUrl);
console.log('\n=== URL LENGTH ===');
console.log(searchUrl.length, 'chars');

return {
  company: company,
  companyDomain: companyDomain,
  searchUrl: searchUrl,
  timestamp: new Date().toISOString()
};
