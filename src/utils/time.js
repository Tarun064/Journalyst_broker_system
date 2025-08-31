const toISO = (d) => (d instanceof Date ? d.toISOString() : new Date(d).toISOString());
module.exports = { toISO };
