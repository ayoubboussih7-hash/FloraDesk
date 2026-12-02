export async function lesarticle() {
    const fetc = await fetch("../data/plants.json")
    if (!fetc.ok) {
        throw new Error("the error");
    }
    const data = await fetc.json()
    return data
}