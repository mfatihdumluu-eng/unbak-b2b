import { neon } from '@neondatabase/serverless';
export default async function handler(req,res) {
 if(req.method!=='GET') return res.status(405).end();
 try {const sql=neon(process.env.DATABASE_URL); const categories=await sql`SELECT id,slug,name_en,name_tr,name_nl FROM categories ORDER BY id`;const products=await sql`SELECT id,category_id,sku,name,brand,pack_size,barcode,image_url FROM products WHERE published=true ORDER BY name LIMIT 1000`;res.setHeader('Cache-Control','no-store');return res.status(200).json({categories,products});}catch{return res.status(503).json({error:'Catalog temporarily unavailable'});}
}