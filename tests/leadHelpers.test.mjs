import { strict as assert } from 'assert';
import { buildLeadData } from '../src/lib/leadHelpers.mjs';

const session = { user: { name: 'Alice Buyer', email: 'alice@example.com' } };
const validBody = { propertyId: 'p1', ownerId: 'o1', buyerPhone: '9999999999' };
const result = buildLeadData(validBody, session);
assert.equal(result.error, undefined);
assert.equal(result.leadData.buyerName, 'Alice Buyer');
assert.equal(result.leadData.buyerEmail, 'alice@example.com');
assert.equal(result.leadData.propertyId, 'p1');
assert.equal(result.leadData.ownerId, 'o1');
assert.equal(result.leadData.buyerPhone, '9999999999');

const invalidResult = buildLeadData({ propertyId: 'p1', buyerPhone: '9999999999' }, session);
assert.equal(invalidResult.error, 'propertyId, ownerId, and buyerPhone are required');

console.log('leadHelpers tests passed');
