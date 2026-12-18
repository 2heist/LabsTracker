import 'dotenv/config'
import { z } from 'zod'

const envSсhema = z.object({
    DATABASE_URL: z.string().min(1),
    PORT: z.coerce.number().default(3000)
});

export const env = envShema.parse(process.env);