
async function fetchData(url){
    const data = await fetch(url)
    const result = await data.json()
    console.log(result)
}

