
import z from "zod";

export const taskSchema = z.object({
    tasks: z.array(
        z.object({
            title: z.string(),
            priority: z.string(),
            dueDate: z.string()
        })
    )
})