const { Task, Tag, TaskTags } = require("../models/relations.model.js");

const CREATE = async (req, res) => {
    try {
        const { taskId, tagId } = req.body;
        const newData = await TaskTags.create({ taskId, tagId });
        
        return res.json({
            message: "Success",
            data: newData,
        });
    } catch (error) {
        console.error("SQL error:", error.parent?.detail || error.message);
        return res.status(400).json({ 
            message: "Error!", 
            detail: error.parent?.detail || error.message 
        });
    }
}

const GET = async (req, res) => {
    const data = await TaskTags.findAll({
        include: [
            { model: Task, as: 'task' },
            { model: Tag, as: 'tag'}
        ]
    })
    res.json({
        message: "Success",
        data: data,
    })
}

const DELETE = async (req, res) => {
    const { id } = req.params;
    
    try {
        const deleted = await TaskTags.destroy({
            where: { id: id }
        });
        
        if (deleted === 0) {
            return res.json({ message: "Data not found" });
        }

        return res.json({ message: "Successfully deleted" });

    } catch (error) {
        console.log("Error:", error.message)
    }
}



module.exports = {
    CREATE,
    GET,
    DELETE,
}

