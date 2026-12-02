import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

// Each cover has a newly generated scene. The name and product pixels come
// from the real case assets; no model redraws identifiable project work.
const root = process.cwd();
const card = 'public/illustrations/case-thumbs/cards/';
const sceneDir = 'public/illustrations/case-thumbs/campaign-scenes/';
const suppliedDir = 'assets/campaign-supplied/';
const outDir = join(root, 'public/illustrations/case-thumbs/campaign-v2');
const names = {
  'roos-ruckus': ["public/cases/Roo's Ruckus/Cover.png", [.22,.45,.65,.42], card+'roos.webp', [0,0,1,1], 'feather', [40,410,560,280], [330,80,850,530]],
  'dispatch-center': ['public/cases/dispatch-center/Cover.webp', [.047,.285,.556,.35], 'public/cases/dispatch-center/Cover.webp', [.65,.31,.313,.38], 'luma', [40,320,630,260], [625,185,530,410]],
  'meridian-hr': ['public/cases/meridian-hr/Cover.svg', [.038,.14,.483,.447], 'public/cases/meridian-hr/Cover.svg', [.588,.207,.383,.54], 'luma', [35,330,615,300], [650,180,500,440]],
  keno: ['assets/case-originals/cases/keno/Cover.png', [.21,.36,.59,.40], 'assets/case-originals/cases/keno/Slide 1.png', [.015,.03,.78,.94], 'feather', [45,410,630,250], [485,105,680,505]],
  'mars-last-stand': [card+'mars.webp', [.02,.18,.47,.42], card+'mars.webp', [.48,.02,.52,.96], 'luma', [45,400,565,260], [510,95,675,565]],
  'xy-ecosystem': [card+'xy.webp', [.01,.23,.98,.55], 'public/cases/xy-ecosystem/2 XY Protocols/2.webp', [.4,.07,.58,.88], 'luma', [35,400,700,270], [715,130,445,500]],
  xygo: [card+'xygo.webp', [.03,.29,.54,.42], card+'xygo.webp', [.48,.16,.5,.67], 'luma', [50,395,565,250], [580,170,575,420]],
  soloos: ['public/cases/soloos/Cover.svg', [.04,.07,.45,.19], 'public/cases/soloos/Cover.svg', [.06,.35,.88,.57], 'luma', [50,365,525,185], [515,155,645,455]],
  vivaro: [card+'vivaro.webp', [.03,.28,.54,.42], card+'vivaro.webp', [.55,.07,.43,.87], 'luma', [50,385,570,270], [625,105,485,545]],
  balvoi: [card+'balvoi.webp', [.07,.31,.70,.39], 'public/cases/balvoi/2.webp', [.36,.1,.62,.83], 'luma', [45,420,625,230], [590,140,560,485]],
  nexwave: [card+'nexwave.webp', [.03,.31,.54,.42], card+'nexwave.webp', [.55,.17,.43,.66], 'luma', [45,390,565,265], [620,165,515,440]],
  aihive: [card+'aihive-cover.webp', [.04,.29,.55,.43], card+'aihive-cover.webp', [.53,.14,.45,.72], 'luma', [40,395,575,265], [620,165,515,455]],
  ineed: [card+'ineed.webp', [.03,.27,.55,.43], card+'ineed.webp', [.51,.1,.46,.77], 'luma', [40,400,575,260], [615,155,520,460]],
  spearthrone: ['assets/case-originals/cases/Spearthrone/Cover.png', [.12,.25,.76,.48], 'assets/case-originals/cases/Spearthrone/Slide 2.png', [.08,.30,.82,.62], 'feather', [40,420,660,265], [520,155,640,440]],
  'duck-master': [card+'duck.webp', [.02,.3,.57,.44], card+'duck.webp', [.65,.07,.33,.89], 'luma', [40,400,600,280], [690,95,440,545]],
  'razer-ui': [card+'razer.webp', [.03,.26,.55,.46], card+'razer.webp', [.49,.15,.5,.68], 'luma', [40,390,575,270], [600,150,560,460]],
};
// Owner-supplied artwork takes priority over older case-cover layers.
// WebP derivatives retain the supplied compositions, logos, and screen content.
const supplied = {
  'roos-ruckus': {
    artwork: ['roos-game.webp', [0, 0, 1, 1], [420, 18, 760, 714], 'transparent'],
    nameInArtwork: true,
  },
  'mars-last-stand': {
    artwork: ['mars-soldier.webp', [0, 0, 1, 1], [650, 35, 540, 700], 'transparent'],
  },
  vivaro: {
    artwork: ['vivaro-ui.webp', [0, 0, 1, 1], [552, 135, 610, 455], 'panel'],
  },
  xygo: {
    artwork: ['xygo-ui.webp', [0, 0, 1, 1], [505, 130, 650, 485], 'transparent'],
  },
  'duck-master': {
    artwork: ['duck-ui.webp', [0, 0, 1, 1], [730, 45, 330, 660], 'transparent'],
  },
  spearthrone: {
    artwork: ['spearthrone-game.webp', [0, 0, 1, 1], [30, 58, 1140, 620], 'transparent'],
    nameInArtwork: true,
  },
  balvoi: {
    name: ['balvoi-logos.webp', [.11, .56, .78, .41], [35, 395, 550, 205], 'transparent'],
    artwork: ['balvoi-ui.webp', [0, 0, 1, 1], [550, 125, 610, 455], 'panel'],
  },
  nexwave: {
    name: ['nexwave-logo.webp', [.08, .23, .84, .57], [40, 370, 540, 235], 'transparent'],
    artwork: ['nexwave-ui.webp', [0, 0, 1, 1], [540, 120, 625, 470], 'panel'],
  },
  ineed: {
    name: ['ineed-logo.webp', [0, 0, 1, 1], [40, 390, 560, 215], 'transparent'],
    artwork: ['ineed-ui.webp', [0, 0, 1, 1], [752, 76, 345, 625], 'panel'],
    // The mark has dark lettering; a light plaque keeps the supplied colors legible.
    namePlate: true,
  },
  'razer-ui': {
    name: ['razer-logo.webp', [0, 0, 1, 1], [35, 390, 590, 195], 'transparent'],
    artwork: ['razer-ui.webp', [0, 0, 1, 1], [675, 70, 375, 630], 'panel'],
  },
  aihive: {
    name: ['aihive-wordmark.webp', [0, 0, 1, 1], [50, 390, 545, 170], 'transparent'],
    artwork: ['aihive-screen.webp', [0, 0, 1, 1], [650, 74, 480, 595], 'panel'],
    namePlate: true,
  },
};
function smooth(n) { const t=Math.max(0,Math.min(1,n)); return t*t*(3-2*t); }
async function piece(source, fraction, at, mode) {
  const path=join(root,source), meta=await sharp(path).metadata();
  const crop={left:Math.floor(meta.width*fraction[0]),top:Math.floor(meta.height*fraction[1]),width:Math.floor(meta.width*fraction[2]),height:Math.floor(meta.height*fraction[3])};
  crop.width=Math.min(crop.width,meta.width-crop.left); crop.height=Math.min(crop.height,meta.height-crop.top);
  const w=at[2],h=at[3];
  const {data,info}=await sharp(path).extract(crop).resize(w,h,{fit:'contain',background:'#00000000'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*info.channels;
    const edge=Math.min(x/(w*.08),(w-1-x)/(w*.10),y/(h*.09),(h-1-y)/(h*.12));
    const brightness=Math.max(data[i],data[i+1],data[i+2]);
    const alpha=mode==='luma'?smooth((brightness-20)/90):1;
    data[i+3]=Math.round(data[i+3]*smooth(edge)*alpha);
  }
  return sharp(data,{raw:{width:w,height:h,channels:info.channels}}).png().toBuffer();
}
async function suppliedLayer([file,fraction,at,mode]) {
  const path=join(root,suppliedDir,file), meta=await sharp(path).metadata();
  const crop={left:Math.floor(meta.width*fraction[0]),top:Math.floor(meta.height*fraction[1]),width:Math.floor(meta.width*fraction[2]),height:Math.floor(meta.height*fraction[3])};
  crop.width=Math.min(crop.width,meta.width-crop.left); crop.height=Math.min(crop.height,meta.height-crop.top);
  const width=at[2],height=at[3];
  if(mode==='luma') return piece(suppliedDir+file,fraction,at,'luma');
  let layer=sharp(await sharp(path).extract(crop).png().toBuffer());
  if(mode==='transparent') {
    layer=layer.resize(width,height,{fit:'contain',background:'#00000000'});
  } else {
    layer=layer.resize(width,height,{fit:'contain',background:'#1d1730'});
  }
  let {data,info}=await layer.ensureAlpha().raw().toBuffer({resolveWithObject:true});
  if(mode==='panel') {
    const radius=22;
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
      const dx=Math.max(radius-x-1,0,x-(width-radius));
      const dy=Math.max(radius-y-1,0,y-(height-radius));
      const distance=Math.hypot(dx,dy);
      if(distance>radius-1) data[(y*width+x)*info.channels+3]=0;
    }
  }
  return sharp(data,{raw:{width,height,channels:info.channels}}).png().toBuffer();
}
await mkdir(outDir,{recursive:true});
for(const [id,[nameSource,nameCrop,productSource,productCrop,nameMode,nameAt,productAt]] of Object.entries(names)){
  const choice=supplied[id];
  const selectedName=choice?.name;
  const selectedArt=choice?.artwork;
  const name=choice?.nameInArtwork?null:selectedName?await suppliedLayer(selectedName):await piece(nameSource,nameCrop,nameAt,nameMode);
  const product=selectedArt?await suppliedLayer(selectedArt):await piece(productSource,productCrop,productAt,'feather');
  const namePosition=selectedName?selectedName[2]:nameAt;
  const artPosition=selectedArt?selectedArt[2]:productAt;
  const layers=[];
  if(choice?.namePlate){
    const plate=Buffer.from(`<svg width="${namePosition[2]}" height="${namePosition[3]}"><rect x="0" y="0" width="100%" height="100%" rx="24" fill="#fff9f0"/></svg>`);
    layers.push({input:plate,left:namePosition[0],top:namePosition[1]});
  }
  layers.push({input:product,left:artPosition[0],top:artPosition[1]});
  if(name)layers.push({input:name,left:namePosition[0],top:namePosition[1]});
  await sharp(join(root,sceneDir,id+'.webp')).composite(layers).webp({quality:86,effort:5}).toFile(join(outDir,id+'.webp'));
  console.log(id);
}
