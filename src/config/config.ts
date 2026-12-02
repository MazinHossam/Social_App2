import  { resolve } from 'node:path';
import { config } from "dotenv";
config({path:resolve(`./.env.${process.env.NODE_ENV}`)})
export const PORT = process.env.PORT || process.env.port || 3000;

export const DB_URI=process.env.DB_URI as string
export const REDIS_URI=process.env.REDIS_URI as string
export const SALT_ROUND=parseInt(process.env.SALT_ROUND ?? '10')
export const EMAIL_APP=process.env.EMAIL_APP
export const APP_EMAIL_PASSWORD=process.env.APP_EMAIL_PASSWORD
export const RESEND_API_KEY=process.env.RESEND_API_KEY
export const EMAIL_FROM=process.env.EMAIL_FROM
export const TOKEN_KEY_USER=process.env.TOKEN_KEY_USER
export const TOKEN_KEY_ADMIN=process.env.TOKEN_KEY_ADMIN
export const TOKEN_KEY_USER_REFRESH=process.env.TOKEN_KEY_USER_REFRESH
export const TOKEN_KEY_ADMIN_REFRESH=process.env.TOKEN_KEY_ADMIN_REFRESH


export const FIREBASE_PROJECT_ID=process.env.FIREBASE_PROJECT_ID

export const FIREBASE_CLIENT_EMAIL=process.env.FIREBASE_CLIENT_EMAIL

export const FIREBASE_PRIVATE_KEY=process.env.FIREBASE_PRIVATE_KEY
