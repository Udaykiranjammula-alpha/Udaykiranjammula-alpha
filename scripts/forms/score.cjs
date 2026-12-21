// Four Forms · 80 bpm. Stereo signed 16-bit PCM on stdout.
const rate = 48000, length = rate*24, tau = 2*Math.PI
const mix = [new Float64Array(length), new Float64Array(length)]
function note(start, key, volume, pan, decay, attack, metal) {
  const w = tau*440*2**((key-69)/12)
  for(let j=0,i=Math.round(start*rate);i<length && j<rate*decay*7;j++,i++){
    const t=j/rate, phase=w*t
    const env=volume*Math.exp(-t/decay)*(1-Math.exp(-t/attack))
    const wave=Math.sin(phase+metal*Math.sin(2.007*phase)*Math.exp(-8*t))+.18*Math.sin(phase*2.001)+.1*Math.sin(phase*3)
    mix[0][i]+=env*wave*(1-pan)
    mix[1][i]+=env*wave*pan
  }
}
const chords=[[38,57,64,65,72],[34,53,60,62,69],[41,57,60,67,72],[36,55,62,64,69]]
chords.forEach(([root,...keys],s)=>{
  let a=6*s
  note(a,root,.39,.5,3,.08,0)
  keys.forEach((k,i)=>note(a+.07*i,k-12,.112,.23+.17*i,3.5,.55,0))
  const melody=[[0,2,3,1],[1,3,2,0],[3,1,2,0],[2,1,0,1]][s]
  ;[0,1.125,2.25,3,3.75,4.125,4.875].forEach((t,i)=>{
    note(a+t,keys[melody[i%4]]+(i===4?12:0),i<4?.19:.094,i%2?.68:.32,1,.006,1.6)
  })
  for(let i=0;i<8;i++)note(a+i*.75,root+12,i%2?.09:.2,.5,.11,.012,.45)
})
const pcm=Buffer.alloc(length*4)
for(let i=0;i<length;i++)for(let c=0;c<2;c++){
  if(i>=18000)mix[c][i]+=.24*mix[1-c][i-18000]
  pcm.writeInt16LE(Math.round(30600*Math.tanh(mix[c][i]*1.9)*Math.min(1,(length-1-i)/74000)),4*i+2*c)
}
process.stdout.write(pcm)
