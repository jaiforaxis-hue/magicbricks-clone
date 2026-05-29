const fs = require('fs');
const path = require('path');

const propertyIdPath = path.join(__dirname, '..', 'src', 'app', 'api', 'properties', '[id]', 'route.js');
const propertyRoutePath = path.join(__dirname, '..', 'src', 'app', 'api', 'properties', 'route.js');
const leadsRoutePath = path.join(__dirname, '..', 'src', 'app', 'api', 'leads', 'route.js');

const propertyIdContent = fs.readFileSync(propertyIdPath, 'utf8');
const propertyRouteContent = fs.readFileSync(propertyRoutePath, 'utf8');
const leadsRouteContent = fs.readFileSync(leadsRoutePath, 'utf8');

function fail(message) {
  console.error('Test failed:', message);
  process.exit(1);
}

if (propertyIdContent.includes('await params')) {
  fail('found "await params" in ' + propertyIdPath);
}

if (!propertyRouteContent.includes('query.priceValue')) {
  fail('expected numeric price filtering via priceValue in ' + propertyRoutePath);
}

if (!propertyRouteContent.includes('function parsePriceValue')) {
  fail('expected parsePriceValue helper in ' + propertyRoutePath);
}

if (!leadsRouteContent.includes('getServerSession()')) {
  fail('expected getServerSession() in leads POST route at ' + leadsRoutePath);
}

if (!leadsRouteContent.includes('Unauthorized')) {
  fail('expected Unauthorized check in leads POST route at ' + leadsRoutePath);
}

console.log('All route validation tests passed.');
process.exit(0);
