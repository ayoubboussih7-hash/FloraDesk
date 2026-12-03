export async function ville(nomville) {
    const apikey = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nomville)}&count=5&language=fr`)
    if (!apikey.ok) {
        throw new Error("Erreur lors de la récupération des coordonnées de la ville.");
    }
    const data = await apikey.json();
    if (!data.results || data.results.length === 0) {
        throw new Error("Aucun résultat trouvé pour la ville spécifiée.");
    }
    console.log(data);
    return data
}
export async function meteo(latitude, longitude) {
    const apikey = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`)
    if (!apikey.ok) {
        throw new Error("Erreur meteo lors de la récupération des données météorologiques.");
    }
    const data = await apikey.json();
    console.log(data)
    return data.current
}
ville("Casablanca")
meteo(33.5731, -7.5898)