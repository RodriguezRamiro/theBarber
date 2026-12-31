
/* =========================================
   THE BARBER — SITE CONFIGURATION
========================================= */

const SITE_CONFIG = {
  sanity: {
      projectId: "0cdv48l9",
      dataset: "production",
      apiVersion: "2026-12-30",
      useCdn: true
  },

  booking: {
      url: ""
  },

  contact: {
      formspreeEndpoint: ""
  }
};


/* =========================================
 SANITY — CONNECTION TEST
========================================= */

async function testSanityConnection() {
const { projectId, dataset, apiVersion } =
  SITE_CONFIG.sanity;

const query = "count(*)";

const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(query)}`;

try{
  const response = await fetch(url);

  if (!response.ok){
    throw new Error(
      `Sanity API returned status ${response.status}`
    );
  }

  const result = await response.json();

  console.log("Sanity connection successful.");
  console.log("Published docuemnts:", result.result);

  return result.result;

} catch (error){
    console.error("Sanity connection failed:", error);
  return null;
}
}



// Run Connection Test
testSanityConnection()