// FAKE geocode(address), as agreed in the work split. A replaces it in A3
// with the real geocoding call.
//
// Contract: async geocode(address) -> { lat, lon }, or null if the address
// can't be found. address is one string, e.g. "Odos Iatrou 1, Heraklion, Greece".

async function geocode(address) {
  if (!address || !address.trim()) return null;
  return { lat: 35.3387, lon: 25.1442 }; // a fixed point in Heraklion
}

module.exports = { geocode };
