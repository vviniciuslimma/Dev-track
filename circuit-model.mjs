export const stations=[
 {id:'garagem',number:'01',title:'Garagem',subtitle:'Construir',href:'#projetos',description:'Cada projeto é uma volta diferente: do primeiro requisito à interface, à revisão e aos desafios que vão aparecendo.',x:163,y:192},
 {id:'lab',number:'02',title:'Laboratório',subtitle:'Experimentar',href:'#lab',description:'Aqui as ideias saem do papel. Teste uma pequena versão do Habbit e veja como escolhas independentes afetam o progresso.',x:332,y:65},
 {id:'stack',number:'03',title:'Stack',subtitle:'Aprender',href:'#habilidades',description:'Explore as ferramentas que estou colocando em prática e os conhecimentos que ainda quero desenvolver.',x:495,y:218},
 {id:'diario',number:'04',title:'Diário',subtitle:'Evoluir',href:'#diario',description:'Uma volta termina, outra começa. Conheça meus marcos e os próximos passos no desenvolvimento e na cibersegurança.',x:323,y:306}
];
export function stationAt(id){return stations.find(s=>s.id===id)||stations[0]}
export function stepStation(id,direction){const i=stations.indexOf(stationAt(id));return stations[(i+(direction<0?-1:1)+stations.length)%stations.length]}
export function forwardDistance(from,to,length,full=false){if(full)return length;return ((to-from)%length+length)%length}
