const express = require('express')
const studentModel = require('./models/student.model')

const app = express()
app.use(express.json())

app.post('/students', async (req, res) => {
    const student = await studentModel.create(req.body)

    res.json(student)
})
app.get('/students', async (req, res)=>{
    const find = await studentModel.find()
    res.status(200).json(find)
})
app.get('/students/:id', async (req, res)=>{
    const findbyid = await studentModel.findById(req.params.id)
    res.status(200).json(findbyid)
})
app.patch('/students/:id', async (req, res) => {
    const updatedStudent = await studentModel.findByIdAndUpdate(
        req.params.id,
        req.body,     
        { new: true } 
    )

    res.status(200).json(updatedStudent)
})
app.delete('/students/:id', async (req, res) => {
    const deletedStudent = await studentModel.findByIdAndDelete(req.params.id)

    res.status(200).json(deletedStudent)
})


module.exports = app