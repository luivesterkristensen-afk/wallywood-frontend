
export async function fetchData(url){
    const data = await fetch(url)
    if (!data.ok) {
        throw new Error("Kunne ikke få noget data")
    }
    const result = await data.json()
    return result
}

