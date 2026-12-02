// Project the supplied front/back photographs onto the cylindrical garment UVs.
export function photoTexture(canvas,onReady){
 const load=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src;});
 return Promise.all([load('./assets/shirt-front.jpg'),load('./assets/shirt-back.jpg')]).then(images=>{
 const samples=images.map(im=>{const c=document.createElement('canvas');c.width=1152;c.height=1536;const g=c.getContext('2d');g.drawImage(im,0,0,1152,1536);return g.getImageData(0,0,1152,1536).data;});
 const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height,out=g.createImageData(w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const u=x/(w-1),v=1-y/(h-1),t=u*Math.PI*2,front=Math.cos(t)>=0;
 const nx=(front?Math.sin(t):-Math.sin(t))*.5+.5;
 // Four garment-only torso corners, measured in the supplied photographs.
 const corners=front?[[238,350],[875,340],[252,1325],[974,1270]]:[[285,442],[846,482],[214,1250],[822,1300]];
 const k=1-v,a=corners[0],b=corners[1],c=corners[2],d=corners[3];
 const sx=Math.round((a[0]*(1-nx)+b[0]*nx)*(1-k)+(c[0]*(1-nx)+d[0]*nx)*k),sy=Math.round((a[1]*(1-nx)+b[1]*nx)*(1-k)+(c[1]*(1-nx)+d[1]*nx)*k);
 const data=samples[front?0:1],i=(Math.max(0,Math.min(1535,sy))*1152+Math.max(0,Math.min(1151,sx)))*4,j=(y*w+x)*4;
 out.data[j]=data[i];out.data[j+1]=data[i+1];out.data[j+2]=data[i+2];out.data[j+3]=255;
 }g.putImageData(out,0,0);onReady();
 });
}

// Build a sleeve UV texture from the pink ecoprint bands in the supplied photos.
export function sleeveTexture(canvas,onReady){
 const load=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src;});
 return Promise.all([load('./assets/shirt-front.jpg'),load('./assets/shirt-back.jpg')]).then(images=>{
 const sources=images.map(im=>{const c=document.createElement('canvas');c.width=1152;c.height=1536;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c;});
 const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 g.fillStyle='#eeeae0';g.fillRect(0,0,w,h);
 // Transpose the photographed sleeve bands: source x follows sleeve length,
 // while source y wraps around the sleeve. UV v=1 is the cuff.
 const strips=[
  {image:sources[0],x:42,y:355,width:92,height:285},
  {image:sources[0],x:1010,y:355,width:92,height:285},
  {image:sources[1],x:112,y:460,width:92,height:295},
  {image:sources[1],x:978,y:460,width:92,height:295}
 ];
 const panel=w/strips.length;
 strips.forEach((s,i)=>{
  const rotated=document.createElement('canvas');rotated.width=s.height;rotated.height=s.width;
  const r=rotated.getContext('2d');r.translate(rotated.width,0);r.rotate(Math.PI/2);
  r.filter='brightness(1.12) saturate(.92) contrast(.96)';
  r.drawImage(s.image,s.x,s.y,s.width,s.height,0,0,s.width,s.height);r.filter='none';r.setTransform(1,0,0,1,0,0);
  // Feather only the lengthwise edges, keeping the pigment detail intact.
  const edge=r.createLinearGradient(0,0,0,rotated.height);edge.addColorStop(0,'rgba(0,0,0,0)');edge.addColorStop(.12,'rgba(0,0,0,1)');edge.addColorStop(.88,'rgba(0,0,0,1)');edge.addColorStop(1,'rgba(0,0,0,0)');
  r.globalCompositeOperation='destination-in';r.fillStyle=edge;r.fillRect(0,0,rotated.width,rotated.height);r.globalCompositeOperation='source-over';
  g.save();g.beginPath();g.rect(i*panel,0,panel,h);g.clip();g.globalAlpha=.9;
  g.drawImage(rotated,i*panel,24,panel,92);g.restore();
 });
 onReady();
 });
}
