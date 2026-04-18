// services/api.js
const BASE_URL = 'https://api.tvmaze.com';

let SHOW_ID = null;

// Gerçek Prison Break ID'sini TVmaze API üzerinden dinamik olarak (+ kullanarak) buluyoruz.
async function getShowId() {
  if (SHOW_ID) return SHOW_ID;
  const res = await fetch(`${BASE_URL}/singlesearch/shows?q=prison+break`);
  if (!res.ok) throw new Error('Failed to find Prison Break ID');
  const data = await res.json();
  SHOW_ID = data.id;
  return SHOW_ID;
}

export const api = {
  // Get full show info
  async getShow() {
    const id = await getShowId();
    const res = await fetch(`${BASE_URL}/shows/${id}`);
    if (!res.ok) throw new Error('Failed to fetch show');
    return res.json();
  },

  // Get all episodes (with embedded season info)
  async getEpisodes() {
    const id = await getShowId();
    const res = await fetch(`${BASE_URL}/shows/${id}/episodes`);
    if (!res.ok) throw new Error('Failed to fetch episodes');
    return res.json();
  },

  // Get seasons
  async getSeasons() {
    const id = await getShowId();
    const res = await fetch(`${BASE_URL}/shows/${id}/seasons`);
    if (!res.ok) throw new Error('Failed to fetch seasons');
    return res.json();
  },

  // Get episodes for a specific season
  async getSeasonEpisodes(seasonId) {
    const res = await fetch(`${BASE_URL}/seasons/${seasonId}/episodes`);
    if (!res.ok) throw new Error('Failed to fetch season episodes');
    return res.json();
  },

  // Get cast members
  async getCast() {
    const id = await getShowId();
    const res = await fetch(`${BASE_URL}/shows/${id}/cast`);
    if (!res.ok) throw new Error('Failed to fetch cast');
    return res.json();
  },

  // Get a single episode
  async getEpisode(episodeId) {
    const res = await fetch(`${BASE_URL}/episodes/${episodeId}`);
    if (!res.ok) throw new Error('Failed to fetch episode');
    return res.json();
  },

  // Get a single person (character/actor)
  async getPerson(personId) {
    const res = await fetch(`${BASE_URL}/people/${personId}?embed=castcredits`);
    if (!res.ok) throw new Error('Failed to fetch person');
    return res.json();
  },

  // Search episodes by name
  async searchEpisodes(query) {
    const episodes = await api.getEpisodes();
    return episodes.filter(ep =>
      ep.name.toLowerCase().includes(query.toLowerCase()) ||
      (ep.summary && ep.summary.toLowerCase().includes(query.toLowerCase()))
    );
  },
};
