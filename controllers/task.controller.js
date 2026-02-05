const { where } = require("sequelize");
const { User } = require("../models/relations.model.js")
const { Task } = require("../models/relations.model.js")

const CREATE = async (req, res) => {
    let reqBody = req.body

    const { userId, title, description, isCompleted, priority, dueDate } = reqBody;

        const newData = await Task.create({
        userId,
        title,
        description,
        isCompleted,
        priority,
        dueDate,
    })
    
    return res.json({
        message: "Success",
        data: newData,
    })

}

const GET = async (req, res) => {
    const data = await Task.findAll({
        include: { model: User, as: 'owner' },
    })
    res.json({
        message: "Success",
        data: data,
    });
}

const GET_BY_ID = async (req, res) => {
    const { id } = req.params;

    try {
        const data = await Task.findByPk(id, {
            include: [
                { model: User, as: "owner" }
            ]
        })

        if (!data) {
            return res.json({ message: "Data not found" })
        }

        return res.json({
            message: "Success",
            data: data
        })
    } catch (error) {
        console.log({ message: "Server error", error: error.message })
    }
}

const DELETE = async (req, res) => {
    const { id } = req.params

    try {
        const deleted = await Task.destroy({
            where: { id }
        })

        if (!deleted) {
            return res.json({ message: "Task not found" })
        }

        return res.json({ message: "Deleted" })

    } catch (error) {
        console.log({ message: "Server error", error: error.message })
    }
}

const UPDATE = async (req, res) => {
    const { id } = req.params
    const { userId, title, description, isCompleted, priority, dueDate } = req.body

    try {
        const [updatedRows] = await Task.update(
            { userId, title, description, isCompleted, priority, dueDate },
            { where: { id } }
        )

        if (!updatedRows) {
            return res.json({ message: "Task not found" })
        }

        const updatedTask = await Task.findByPk(id, {
            include: { model: User, as: "owner" } 
        })

        res.json({
            message: "Updated",
            data: updatedTask
        })
    } catch (error) {
        console.log({ message: "Server error", error: error.message })
    }
}


module.exports = {
    CREATE,
    GET,
    GET_BY_ID,
    DELETE,
    UPDATE,
}

