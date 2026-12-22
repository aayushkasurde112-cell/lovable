import express from "express"
import { prisma } from "@workspace/database";
import axios from "axios";
import { Sandbox } from '@e2b/code-interpreter'                                                       
 
const app = express();
app.use(express.json());

app.post("/prompt", async (req, res) => {
    let projectDb = await prisma.project.findFirst({where:{id : req.body.id}});
    if(!projectDb){
        projectDb = await prisma.project.create({
            data: {
                id: req.body.id,
                initialPrompt: req.body.prompt,
                title:req.body.prompt
            }
        });
    }
    if (!projectDb.activeSandboxId) {
        const s = await Sandbox.create({
            template: "aayushs-project-c521/react"
        }) // Creates a persistent sandbox session
        await prisma.project.update({
            where: {
                id: req.body.id,
            }, 
            data: {
                activeSandboxId: s.sandboxId
            }
        })
    }
    await axios.post(`/message/push`, {
    projectid :req.body.id,
    prompt : req.body.prompt,
})

})



// app.get("/es", (req, res) => {
//     const messages = agentOrchestrator.get(req.query.projectId)
//     res.pipe(es)
// })

// app.get("/sandboxurl", () => {
//     res.json({url: agentOrchetrator.getUrl(req.query.projectId)})  
// })
