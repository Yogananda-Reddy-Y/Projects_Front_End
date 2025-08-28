function getAgePredication(){
    const result_data = document.getElementById('result_data');
    const name = document.getElementById('name');
    const age = document.getElementById('age');
    const count = document.getElementById('count');
    const inputName = document.getElementById('person_name').value;

    const data = fetch(`https://api.agify.io?name=${inputName}`)
    .then((data) => {
        const originalData = data.json();
        return originalData;
    }).then((originalData) => {
        console.log(originalData);
        result_data.innerText = `${originalData.name} is ${originalData.age} years old`;
        name.innerText = originalData.name;
        age.innerText = originalData.age;
        count.innerText = originalData.count;


    }).catch(()=> {
        console.log("apis calling failed")
    });
}

function getNationalPredication(){
    const name = document.getElementById('name');
    const countries = document.getElementById('countries');
    const count = document.getElementById('count');
    const inputName = document.getElementById('person_name').value;

    const data = fetch(`https://api.nationalize.io/?name=${inputName}`)
    .then((data) => {
        const originalData = data.json();
        return originalData;
    }).then((originalData) => {
        console.log(originalData);
        name.innerText = originalData.name;
        count.innerText = originalData.count;

        let countries_list = ``;
        let regionNames = new Intl.DisplayNames(['en'], {type: 'region'});

        for (let index = 0; index < originalData.country.length; index++) {
            
            countries_list += (index+1) +' . ' +regionNames.of(originalData.country[index].country_id) + ' <br> ';
            
        }
        countries.innerHTML = countries_list;
    }).catch(()=> {
        console.log("apis calling failed")
    });
}

function getGenderPredication(){
    const result_data = document.getElementById('result_data');
    const name = document.getElementById('name');
    const gender = document.getElementById('gender');
    const count = document.getElementById('count');
    const inputName = document.getElementById('person_name').value;

    const data = fetch(`https://api.genderize.io/?name=${inputName}`)
    .then((data) => {
        const originalData = data.json();
        return originalData;
    }).then((originalData) => {
        console.log(originalData);
        name.innerText = originalData.name;
        gender.innerText = originalData.gender;
        count.innerText = originalData.count;

    }).catch(()=> {
        console.log("apis calling failed")
    });
}


function getAdvise(){
    const result_data = document.getElementById('result_data');

    const data = fetch(`https://api.adviceslip.com/advice`)
    .then((data) => {
        const originalData = data.json();
        return originalData;
    }).then((originalData) => {
        console.log(originalData);
        result_data.innerText = `${originalData.slip.advice}`;

    }).catch(()=> {
        console.log("apis calling failed")
    });
}

function getIPAddress(){
    const ip = document.getElementById('ip');
   // const country = document.getElementById('country');
    //const region = document.getElementById('region');
    //const city = document.getElementById('city');
    //const zipcode = document.getElementById('zipcode');
    //const timezone = document.getElementById('timezone');

    const data = fetch(`https://api.ipify.org/?format=json`)
    .then((data) => {
        const originalData = data.json();
        return originalData;
    }).then((originalData) => {
        console.log(originalData);
        ip.innerText = `${originalData.ip}`;
        //country.innerText = `${originalData.country_name}`;
        //region.innerText = `${originalData.region_name}`;
        //city.innerText = `${originalData.city}`;
        //zipcode.innerText = `${originalData.zip_code}`;
        //timezone.innerText = `${originalData.time_zone}`;

    }).catch(()=> {
        console.log("apis calling failed")
    });
}

function getFactAboutCat(){
    const result_data = document.getElementById('result_data');

    const data = fetch(`https://catfact.ninja/fact`)
    .then((data) => {
        const originalData = data.json();
        return originalData;
    }).then((originalData) => {
        console.log(originalData);
        result_data.innerText = `${originalData.fact}`;

    }).catch(()=> {
        console.log("apis calling failed")
    });
}

function getChunkJokes(){
    const result_data = document.getElementById('result_data');

    const data = fetch(`https://api.chucknorris.io/jokes/random`)
    .then((data) => {
        const originalData = data.json();
        return originalData;
    }).then((originalData) => {
        console.log(originalData);
        result_data.innerText = `"${originalData.value}"`;

    }).catch(()=> {
        console.log("apis calling failed")
    });
}

async function getRandomJokes(){
    const result_data = document.getElementById('result_data');
    const jokes_category = document.getElementById('jokes_category');
    const result_data_second = document.getElementById('result_data_second');
   
    const response = await fetch("https://v2.jokeapi.dev/joke/Any");
    const originalData = await response.json();
    console.log(originalData);
    const catagry = originalData.category;
    const typ = originalData.type;

    jokes_category.innerText = catagry;

    if (typ == 'single' || typ == 'Single') {
        result_data.innerText = originalData.joke;
        result_data_second.innerText = ``;
    }else{
        result_data.innerText = `${originalData.setup}`;
        result_data_second.innerText = `"${originalData.delivery}"`;
    }
}

