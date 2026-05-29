export function buildLeadData(body, session) {
  const leadData = {
    ...body,
    buyerName: body.buyerName || session?.user?.name || 'Buyer',
    buyerEmail: body.buyerEmail || session?.user?.email,
  };

  if (!leadData.propertyId || !leadData.ownerId || !leadData.buyerPhone) {
    return {
      error: 'propertyId, ownerId, and buyerPhone are required',
    };
  }

  return { leadData };
}
