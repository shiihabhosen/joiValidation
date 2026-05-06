const express = require('express'); 
const app = express();
const Joi = require('joi');


app.use(express.json());


const userSchema = Joi.object({
    username: Joi.string().required().min(3).max(15),
    email: Joi.string().email().required(),
    password: Joi.string().required().pattern(new RegExp('^[a-zA-Z0-9]{3,30}')),
    conformPassword: Joi.string().required().valid(Joi.ref('password')).messages({
        'any.only': 'Passwords do not match'
    })
})

// routes
app.post("/validation", (req,res)=>{
    const {error} = userSchema.validate(req.body)
    if(error){
        res.json({error})
    }else{
        res.json(req.body)
    }
    
})
// server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
})