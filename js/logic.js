(function(root){
  const other=p=>p==='X'?'O':'X';
  function result(board,size,run){
    const lines=[]; for(let r=0;r<size;r++)for(let c=0;c<size;c++){
      for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){const endR=r+(run-1)*dr,endC=c+(run-1)*dc;if(endR>=size||endC<0||endC>=size)continue;const line=[];for(let k=0;k<run;k++)line.push((r+k*dr)*size+c+k*dc);lines.push(line);}
    }
    for(const line of lines){const v=board[line[0]];if(v&&line.every(i=>board[i]===v))return {winner:v,line};}
    return board.includes('')?null:{winner:'TIE',line:null};
  }
  function newGame(size=3,starter='X'){return {size,run:size===3?3:size===4?4:5,board:Array(size*size).fill(''),turn:starter,starter,result:null,score:{X:0,O:0,TIE:0},history:[],startedAt:Date.now(),elapsed:0,moves:0};}
  function play(g,i){if(g.result||!Number.isInteger(i)||i<0||i>=g.board.length||g.board[i])return false;g.history.push({board:[...g.board],turn:g.turn,result:g.result,score:{...g.score},moves:g.moves});g.board[i]=g.turn;g.moves++;g.result=result(g.board,g.size,g.run);if(g.result)g.score[g.result.winner]++;else g.turn=other(g.turn);return true;}
  function undo(g){const s=g.history.pop();if(!s)return false;g.board=s.board;g.turn=s.turn;g.result=s.result;g.score=s.score;g.moves=s.moves;return true;}
  function nextRound(g){g.starter=other(g.starter);Object.assign(g,{board:Array(g.size*g.size).fill(''),turn:g.starter,result:null,history:[],startedAt:Date.now(),elapsed:0,moves:0});}
  function minimax3(b,turn,me,depth){const r=result(b,3,3);if(r)return r.winner==='TIE'?0:r.winner===me?10-depth:depth-10;const vals=[];for(let i=0;i<9;i++)if(!b[i]){b[i]=turn;vals.push(minimax3(b,other(turn),me,depth+1));b[i]='';}return turn===me?Math.max(...vals):Math.min(...vals);}
  function aiMove(board,me,level,size=3){const cells=board.flatMap((v,i)=>v?[]:[i]);if(!cells.length)return -1;if(level==='easy')return cells[Math.floor(Math.random()*cells.length)];if(size===3){const b=[...board];let best=-Infinity,picks=[];for(const i of cells){b[i]=me;const v=minimax3(b,other(me),me,1);b[i]='';if(v>best){best=v;picks=[i];}else if(v===best)picks.push(i);}if(level==='hard')return picks[Math.floor(Math.random()*picks.length)];if(Math.random()<.35)return cells[Math.floor(Math.random()*cells.length)];return picks[Math.floor(Math.random()*picks.length)];}
    const run=size===4?4:5;const scoreMove=i=>{let score=0;const b=[...board];b[i]=me;for(let r=0;r<size;r++)for(let c=0;c<size;c++)for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){let er=r+(run-1)*dr,ec=c+(run-1)*dc;if(er>=size||ec<0||ec>=size)continue;let mine=0,opp=0,empty=0;for(let k=0;k<run;k++){let v=b[(r+k*dr)*size+c+k*dc];if(v===me)mine++;else if(v)opp++;else empty++;}if(!opp)score+=Math.pow(5,mine);if(!mine)score+=Math.pow(4,run-empty); }return score;};let ranked=cells.map(i=>({i,s:scoreMove(i)})).sort((a,b)=>b.s-a.s);if(level==='medium'&&Math.random()<.35)return cells[Math.floor(Math.random()*cells.length)];return ranked[0].i;
  }
  root.Logic={newGame,play,undo,nextRound,aiMove,result};if(typeof module!=='undefined')module.exports=root.Logic;
})(typeof globalThis!=='undefined'?globalThis:this);
