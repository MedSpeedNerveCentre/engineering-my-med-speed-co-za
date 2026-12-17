import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
export default async function(req: Request): Promise<Response> {
  const reply = (body: object, status: number) => Response.json(body, {status,headers:{'Cache-Control':'no-store'}});
  if (req.method !== 'POST') return reply({error:'Method not allowed'},405);
  if (!req.headers.get('Authorization')) return reply({error:'Unauthorized'},401);
  try {
    const caller = await createClientFromRequest(req).auth.me();
    if (!caller) return reply({error:'Unauthorized'},401);
    if (caller.role !== 'admin') return reply({error:'Forbidden'},403);
    return reply({ok:true,check:'backend-readiness'},200);
  } catch (error) {
    const status = (error as {status?:number}).status;
    return status === 401 || status === 403
      ? reply({error:'Unauthorized'},401)
      : reply({error:'Unavailable'},503);
  }
}