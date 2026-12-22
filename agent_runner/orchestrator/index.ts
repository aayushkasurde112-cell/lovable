import express from "express";  
import axios from "axios";                                                   
import { prisma } from "@workspace/database";
 
const app = express();
app.use(express.json());

app.post("/message/push",async (req,res)=>{
    const { projectid, prompt } = req.body;//object destruction

    const projectDb = await prisma.project.findFirst({where:{id : projectid}});
    if(!projectDb){
        res.status(411).json({
            message : "Project does not exist"
        })
        return;
    }

    if(projectDb.aliveAgentNodeId){
        const node = await prisma.workerNode.findFirst({
            where: {id : projectDb.aliveAgentNodeId}
        })
        if(!node){
            throw new Error("Node not found!")
        }

        axios.post(`${node.ip}/message/push`, {
            projectid, prompt
        })
    }else{
        const nodes = await prisma.workerNode.findMany({orderBy: {cpu : "asc"}})
        const assignedNode = nodes[0]

        if(!assignedNode){
            throw new Error ("No worker node found!")
        }

        await prisma.project.update({
            where: {
                id : projectid
            },data: {
                aliveAgentNodeId : assignedNode.id
            }
        })
    }
})

app.listen(3001)

