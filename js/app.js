(() => {
'use strict';
const $=id=>document.getElementById(id),KEY='ttt-ultimate-v2';
const defaults={mode:'ai',size:3,side:'X',difficulty:'medium',names:{X:'You',O:'Computer'},avatars:{X:'⚡',O:'🤖'},challenge:false,theme:'midnight',boardStyle:'classic',sound:true,animations:true,stats:{wins:0,losses:0,draws:0,streak:0,bestStreak:0,bestScore:0},history:[],leaderboard:{},sessionScore:{X:0,O:0,TIE:0}};
let data=load(),game=Logic.newGame(data.size),mode=data.mode,side=data.side,challenge=data.challenge,gameStarted=false,finishedRecorded=false,aiTimer=null,clock=null,turnSeconds=10,turnStarted=Date.now(),toastTimer=null,installPrompt=null,lastAutoSave=0;
if(data.currentGame&&[3,4,5].includes(data.currentGame.size)&&Array.isArray(data.currentGame.board)&&data.currentGame.board.length===data.currentGame.size**2){game={...data.currentGame,startedAt:Date.now()};gameStarted=game.moves>0&&!game.result;finishedRecorded=!!game.result;}
function load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch{return structuredClone(defaults);}}
function save(){try{if(game)data.currentGame={...game,board:[...game.board],history:game.history.map(h=>({...h,board:[...h.board],score:{...h.score}})),elapsed:game.elapsed+(gameStarted&&!game.result?(Date.now()-game.startedAt)/1000:0),startedAt:Date.now()};localStorage.setItem(KEY,JSON.stringify(data));}catch{notify('Storage is full. Export your data to keep a backup.');}}
function notify(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600);}
function other(p){return p==='X'?'O':'X';}function playerName(p){return data.names[p]||`Player ${p}`;}function isHumanTurn(){return mode==='pvp'||game.turn===side;}
function
