function fetchData(){

    return new Ptimise((resolve, rrehect) => {
        setTimeout(() => {
            resolve("Data fetched")
        }  
        , 2000)
    })
}

async function fetData(){
    console.log("Fetching data...")

    try {
        const data = await fetchData();
        console.log(data);
    } catch (error) {
        console.log("ERROR");
    }
    finally{
        console.log("Fetch attempt finished.");
    }
}

fetData();