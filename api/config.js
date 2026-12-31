/* Entrega al cliente la URL y la llave pública (anon) desde las variables de entorno de Vercel. ia: solo dice si hay plan con IA. */
const isSecret=k=>{if(k.startsWith('sb_secret_'))return true;
 try{return JSON.parse(Buffer.from(k.split('.')[1],'base64url')).role==='service_role'}catch(e){return false}};
module.exports=(req,res)=>{const url=(process.env.SUPABASE_URL||'').trim(),key=(process.env.SUPABASE_ANON_KEY||'').trim();
 res.setHeader('Cache-Control','no-store');
 if(isSecret(key)){console.error('SUPABASE_ANON_KEY tiene una llave de servidor: cámbiala por la anon/publishable y revócala');return res.status(500).json({error:'config'})}
 res.status(200).json(url&&key?{url,key,ia:!!process.env.ANTHROPIC_API_KEY}:{})};
