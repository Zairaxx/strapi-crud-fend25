const getData = async () => {

    try {
        let response = await axios.get("http://localhost:1337/api/posts?populate=*", {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });

        console.log(response.data);
    } catch (err){
        console.log(err);
    }
}

// getData();

const register = async () => {
    let response = await axios.post("http://localhost:1337/api/auth/local/register", 
        {
            "username": "test4",
            "email": "test4@test.se",
            "password": "Test1234"
    }, {
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    }
    )
}


const login = async () => {
    
    try {
    
    let response = await axios.post("http://localhost:1337/api/auth/local/", 
        {
            "identifier": "user1",
            "password": "Test1234"
    })

    console.log("Logged in! Token: " + response.data.jwt)
    if(response.status === 200){
        const token = response.data.jwt
        localStorage.setItem("token", token)
    }



    getData()

    } catch {
        console.log("Någonting gick fel");
    }

}

login();

























//     let response = await axios.post("http://localhost:1337/api/auth/local", {
//         identifier: "user2@newuser.com",
//         password: "Test1234"
//     })
