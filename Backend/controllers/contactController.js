const contactModel = require('../models/contactModels');
const { sendmailer } = require('../services/mailSend');

exports.Contact = async (req , res) => {
    try{
        const{name , email , phone , message } = req.body;

        if(!name || !email || !phone || !message){
            return res.status(403).json({
                message : 'All Fields are requried'
            })
        }
    
        const createData = await contactModel.create({name , email , phone , message})
        sendmailer(createData)
        return res.status(200).json({
            success : true,
            data : createData,  
            message : "Contact Data Created Successfully"
        })
    }  
    catch(err){
       res.status(500).json({
        success : false,
        message : err.message
       })
    }
}
