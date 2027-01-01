// powerCreeps lobby server. Uses only what ships with Node. Run: node server.js
const zlib=require('zlib'),http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto');
const VERSION='1.30'; // keep in step with index.html
const PORT=Number(process.env.PORT)||3000;
const rooms=new Map(),clients=new Map(); // code -> room, token -> client

// a guest who falls behind skips game updates instead of queueing seconds of old ones
// game updates are compressed on the way to each browser, which cuts what a slow connection has to carry
const backlog=c=>c.res.writableLength+(c.zip?c.zip.writableLength+c.zip.readableLength:0);
const push=(c,msg)=>{
  if(msg.t==='s'&&backlog(c)>=6e4)return;
  const text=`data: ${JSON.stringify(msg)}\n\n`;
  if(c.zip){c.zip.write(text);c.zip.flush(zlib.constants.Z_SYNC_FLUSH)}else c.res.write(text);
};
const roster=room=>push(room.host,{t:'roster',slots:[...room.guests.keys()].sort()});
function newCode(){
  let c;
  do c=Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[crypto.randomInt(24)]).join('');
  while(rooms.has(c));
  return c;
}

function events(req,res,q){
  const head={'Content-Type':'text/event-stream','Cache-Control':'no-cache, no-transform','X-Accel-Buffering':'no'};
  const gzip=/\bgzip\b/.test(req.headers['accept-encoding']||'');
  if(gzip)head['Content-Encoding']='gzip';
  res.writeHead(200,head);
  const token=crypto.randomUUID(),c={res,token};
  if(gzip){c.zip=zlib.createGzip({level:4});c.zip.pipe(res);c.zip.on('error',()=>res.destroy())}
  const close=()=>c.zip?c.zip.end():res.end();
  let room,slot=0;
  if(q.has('host')){
    room={code:newCode(),host:c,guests:new Map()};
    rooms.set(room.code,room);
    push(c,{t:'hosting',token,code:room.code});
  }else{
    room=rooms.get((q.get('join')||'').toUpperCase());
    if(!room){push(c,{t:'error',msg:'No lobby has that code.'});return close();}
    for(slot=1;room.guests.has(slot);slot++);
    if(slot>15){push(c,{t:'error',msg:'That lobby is full.'});return close();}
    room.guests.set(slot,c);
    push(c,{t:'joined',token,slot});
    roster(room);
  }
  c.room=room;c.slot=slot;clients.set(token,c);
  const beat=setInterval(()=>{if(c.zip){c.zip.write(': ping\n\n');c.zip.flush(zlib.constants.Z_SYNC_FLUSH)}else res.write(': ping\n\n')},15000);
  req.on('close',()=>{
    c.zip?.destroy();
    clearInterval(beat);clients.delete(token);
    if(slot){room.guests.delete(slot);if(rooms.has(room.code))roster(room);}
    else{rooms.delete(room.code);for(const g of room.guests.values()){push(g,{t:'error',msg:'The host left.'});g.zip?g.zip.end():g.res.end();}}
  });
}

http.createServer((req,res)=>{
  const url=new URL(req.url,'http://x');
  if(url.pathname==='/events')return events(req,res,url.searchParams);
  if(url.pathname==='/send'&&req.method==='POST'){
    const c=clients.get(url.searchParams.get('token'));
    let body='';
    req.on('data',d=>{body+=d;if(body.length>1e6)req.destroy();});
    req.on('end',()=>{
      try{
        const msg=JSON.parse(body);
        if(c){
          if(c.slot)push(c.room.host,{t:'cmd',slot:c.slot,cmd:msg});
          else for(const g of c.room.guests.values())push(g,msg);
        }
      }catch{}
      res.writeHead(204);res.end();
    });
    return;
  }
  if(url.pathname==='/version'){res.writeHead(200,{'Content-Type':'text/plain','Cache-Control':'no-store'});return res.end(VERSION);}
  if(url.pathname==='/'){
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});
    return fs.createReadStream(path.join(__dirname,'index.html')).pipe(res);
  }
  res.writeHead(404);res.end();
}).listen(PORT,()=>{
  console.log(`\npowerCreeps is running.\n  On this computer:   http://localhost:${PORT}`);
  for(const list of Object.values(os.networkInterfaces()))
    for(const n of list)if(n.family==='IPv4'&&!n.internal)console.log(`  Friends on your Wi-Fi: http://${n.address}:${PORT}`);
  console.log('\nKeep this window open while you play. Press Ctrl+C to stop.');
});
