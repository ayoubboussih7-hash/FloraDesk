export function savegarder(data) {
    localStorage.setItem("plantes", JSON.stringify(data))
}
export function recuperer() {
    const data = localStorage.getItem("plantes")
    return data ? JSON.parse(data) : null
}