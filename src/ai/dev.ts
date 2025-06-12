import { config } from 'dotenv';
config();

import '@/ai/flows/generate-forum-post.ts';
import '@/ai/flows/summarize-forum-thread.ts';