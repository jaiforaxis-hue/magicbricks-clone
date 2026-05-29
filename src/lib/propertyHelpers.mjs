export function parsePriceValue(price) {
  if (typeof price !== 'string') return null;

  const normalized = price.replace(/₹|,|\s+/g, '').toLowerCase();
  const value = parseFloat(normalized.replace(/[^0-9.]/g, ''));

  if (Number.isNaN(value)) return null;
  if (normalized.includes('cr') || normalized.includes('crore')) {
    return value * 10000000;
  }
  if (normalized.includes('lac') || normalized.includes('lakh') || normalized.match(/\d+l\b/)) {
    return value * 100000;
  }
  if (normalized.includes('k')) {
    return value * 1000;
  }
  return value;
}

export function buildPropertyQuery({ city, type, userId, minPrice, maxPrice, beds }) {
  const query = {};

  if (city && city !== 'All') query.city = new RegExp(city, 'i');
  if (type && type !== 'All Properties') query.propertyType = type;
  if (userId) query.user = userId;

  if (minPrice || maxPrice) {
    const priceFilter = {};
    const min = Number(minPrice);
    const max = Number(maxPrice);

    if (!Number.isNaN(min)) priceFilter.$gte = min;
    if (!Number.isNaN(max)) priceFilter.$lte = max;
    if (Object.keys(priceFilter).length) query.priceValue = priceFilter;
  }

  if (beds && beds !== 'Any') {
    const bedCount = parseInt(beds, 10);
    if (!Number.isNaN(bedCount)) query.beds = { $gte: bedCount };
  }

  return query;
}
