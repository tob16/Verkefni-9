
const API_URL = "https://api.artic.edu/api/v1/artworks/search"

/** @typedef {Object} SearchResults
 * @property {any} data
 */

/**
 * @param {string} query 
 * @returns {Promise<SearchResults | null>}
 */

export async function search(query) {
    const url = API_URL + "/?q=" + query;

    console.time("Byrja kall í" + url);
    
    try {
    
    const response = await fetch(url);

    if (!response.ok) {
        throw new error("non 200 status");
    }

    const jsonResult = await response.json();

    console.time("Kláraði kall");

    return jsonResult;
  } catch(err) {
    console.error("Villa í fetch", err);
    return null;
  }
}