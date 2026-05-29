import { strict as assert } from 'assert';
import { buildPropertyQuery, parsePriceValue } from '../src/lib/propertyHelpers.mjs';

assert.equal(parsePriceValue('₹ 1.5 Cr'), 15000000);
assert.equal(parsePriceValue('₹ 95 Lacs'), 9500000);
assert.equal(parsePriceValue('2.3 k'), 2300);
assert.equal(parsePriceValue('1200000'), 1200000);
assert.equal(parsePriceValue('invalid'), null);

const query = buildPropertyQuery({ city: 'Bangalore', type: 'Apartment', userId: 'abc', minPrice: '1000000', maxPrice: '5000000', beds: '2' });
assert.equal(query.city.toString(), '/Bangalore/i');
assert.equal(query.propertyType, 'Apartment');
assert.equal(query.user, 'abc');
assert.deepEqual(query.priceValue, { $gte: 1000000, $lte: 5000000 });
assert.deepEqual(query.beds, { $gte: 2 });

console.log('propertyHelpers tests passed');
