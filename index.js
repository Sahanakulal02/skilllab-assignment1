import express from 'express';
const app = express();
const PORT = 3000;
app.use(express.json());
let bookings=[
    {id:1,name:'sahana',age:20,email:'kulalsahana0205@gmail.com',event:"Synergia",type:"Student"},
    {id:2,name:'Abhishek',age:22,email:'abhikulal@gmail.com',event:"Synergia",type:"Professional"},
]
app.get('/bookings',(req,res)=>{
    res.status(200).json(bookings);
});


app.post('/bookings',(req,res)=>{
    const { name, age, email,event,type } = req.body;
    if (!name || !age || !email || !event || !type) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    const newBooking = {
        id: bookings.length + 1,
        name,
        age,
        email,
        event,
        type
    };
    bookings.push(newBooking);
    res.status(201).json({
        message: 'Booking created successfully',
        booking: newBooking
    });
});

app.put('/bookings/:id',(req,res)=>{
    const index=bookings.findIndex(s=>s.id===parseInt(req.params.id));
    if(index===-1){
        return res.status(404).json({error:'Booking not found'});
    }
    const {name,age,email,event,type}=req.body; //object de structuring 

    

    bookings[index]={...bookings[index],name,age,email,event,type};
    res.status(200).json({
        message:'Booking updated successfully',
        booking:bookings[index]
    });
});

app.delete("/bookings/:name", (req, res) => {
  const name = parseInt(req.params.name);
  const index = bookings.findIndex(s => s.name === name);


+
  bookings.splice(index, 1);
  res.status(200).json({ message: 'Booking deleted successfully' });
});



app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});