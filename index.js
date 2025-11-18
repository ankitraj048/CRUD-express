const express = require('express')

const app = express()

app.use(express.json())

const User = [
    { id: 1, name: "ankit", age: 21, role: "backend developer" }
]


//? get all the users

function getAllUser(req, res) {
    try {
        if (User.length == 0) {
            res.status(404).send("No User exist")
        }
        else {
            res.status(200).send(User)
        }
    }
    catch (err) {
        console.error("error occured : ", err)
        res.status(500).send(err.message);
    }
}



//? Get a user by id

function getuserById(req, res) {
    try {
        const id = Number(req.params.id);

        const user = User.find(u => u.id === id)
        if (user) {
            res.status(200).send(user)
        } else {
            res.status(404).send("User not exist")
        }
    } catch (err) {
        console.error("Error occured : ", err.message)
        res.status(500).send(err.message)
    }
}


//create a user

function createUser(req, res) {

    try {
        const user_data = req.body;


        if (!user_data.name) res.status(400).send("name required")
        if (!user_data.age) res.status(400).send("age required")
        if (!user_data.role) res.status(400).send("role required")


        if (!user_data.id) res.status(400).send("id required")
        else {

            //check if a user exist with the same id
            const user = User.find(u => u.id === user_data.id)
            console.log(user)
            if (user) res.status(409).send("User already exists with this id")
            else {
                User.push(user_data)
                res.status(200).send("User created successfully")
            }

        }


    }
    catch (err) {
        console.error('Error Occured : ', err)
        res.status(500).send(err.message)
    }


}


//?update a user

function updateUser(req, res) {

    try {
        const user_data = req.body;
        const id = Number(req.params.id);

        //check if a  user exist with this id or not
        const user = User.find(u => u.id === id)

        if (user) {
            if (user_data.name) user.name = user_data.name
            if (user_data.age) user.age = user_data.age
            if (user_data.role) user.role = user_data.role
            //if a user tries to change his id
            if (user_data.id && user_data.id != id) {
                res.status(403).send("Id can't be updated")
            }

            res.status(200).send("user updated successfully")
        }
        else {
            res.status(404).send("User not exists with this id")
        }
    }
    catch (err) {
        console.log("Error occured : ", err)
        res.status(500).send(err.message)
    }

}


//?delete a user

function deleteUser(req, res) {
    const id = Number(req.params.id)

    //check if a user exist with this id or not
    const user = User.find(u => u.id === id)
    if (user) {
        //get the index of the user
        const index = User.indexOf(user)
        User.splice(index, 1)
        res.status(200).send("User deleted successfully")
    }
    else {
        res.status(404).send("user not exist with this id")
    }
}


app.get("/user", getAllUser)
app.get("/user/:id", getuserById)
app.post("/user", createUser)
app.patch("/user/:id", updateUser)
app.delete("/user/:id", deleteUser)


app.listen(8080, () => {
    console.log('App is listening at port 8080')
})