//create sampling data 

const mongoose = require("mongoose");
const chat = require("./models/chats.js");

main().then(()=>{
    console.log("connection succeful init");
})
.catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}


let allchats = [
    {
        from: "Kashish",
        to: "Neha",
        msg: "are u coming today",
        created_at: new Date(),
    },

    {
        from: "Abhishek",
        to: "Ravi",
        msg: "Send python notes",
        created_at: new Date(),
    },

    {
        from: "Angel",
        to: "Prachi",
        msg: "I am going back to Mumbai",
        created_at: new Date(),
    },

    {
        from: "Nitin",
        to : "Jitish",
        msg: "send your cv",
        created_at: new Date(),
    },

    {
        from: "Tony",
        to: "Rachel",
        msg: "I am back",
        created_at: new Date(),
    },
];

//insert many data

chat.insertMany(allchats);



