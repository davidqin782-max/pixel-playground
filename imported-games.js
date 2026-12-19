const importedGames=[{"html":"1v1 lol.html","image":"1v1 lol.png"},{"html":"2048.html","image":"2048.png"},{"html":"among us.html","image":"among us.jpg"},{"html":"backrooms.html","image":"backrooms.jpg"},{"html":"basket random.html","image":"basket random.jpg"},{"html":"basketball stars.html","image":"basketball stars.jpg"},{"html":"basketbros.html","image":"basketbros.jpg"},{"html":"bitlife.html","image":"bitlife.jpg"},{"html":"boxing random.html","image":"boxing random.jpg"},{"html":"chrome dino.html","image":"chrome dino.png"},{"html":"crossy road.html","image":"crossy road.jpg"},{"html":"csgo clicker.html","image":"csgo clicker.png"},{"html":"deadshot.html","image":"deadshot.jpg"},{"html":"death run3d.html","image":"death run3D.png"},{"html":"draw the hill.html","image":"draw the hill.jpg"},{"html":"drift boss.html","image":"drift boss.png"},{"html":"drift io.html","image":"drift io.jpg"},{"html":"eaglercraft.html","image":"eaglercraft.png"},{"html":"eggy car.html","image":"eggy car.jpg"},{"html":"ev io.html","image":"ev io.jpg"},{"html":"flappy bird.html","image":"flappy bird.png"},{"html":"fruit ninja.html","image":"Fruit Ninja.jpg"},{"html":"gartic phone.html","image":"gartic phone.jpg"},{"html":"geometry dash.html","image":"geometry dash.jpg"},{"html":"github.html","image":"github.png"},{"html":"google.html","image":"google.png"},{"html":"idle breakout.html","image":"idle breakout.png"},{"html":"jeff bazos.html","image":"JEFF BAZOS.png"},{"html":"krunker.html","image":"krunker.png"},{"html":"mario.html","image":"Mario.gif"},{"html":"minecraft classic.html","image":"minecraft classic.png"},{"html":"monkey mart.html","image":"monkey mart.jpg"},{"html":"neal.fun.html","image":"neal.fun.jpg"},{"html":"paper io.html","image":"paper io.png"},{"html":"retro bowl.html","image":"retro bowl.jpg"},{"html":"roblox.html","image":"roblox.jpg"},{"html":"run3.html","image":"run3.jpg"},{"html":"santa tracker.html","image":"santa tracker.png"},{"html":"shellshockers.html","image":"shellshockers.jpg"},{"html":"short life.html","image":"short life.jpg"},{"html":"slope.html","image":"slope.jpg"},{"html":"slope2.html","image":"slope2.png"},{"html":"slow roads.html","image":"slow roads.jpg"},{"html":"smash karts.html","image":"smash karts.jpg"},{"html":"snake.html","image":"snake.jpg"},{"html":"snow rider 3d.html","image":"snow rider 3D.jpg"},{"html":"soccer random.html","image":"soccer random.jpg"},{"html":"spidey swing.html","image":"spidey swing.jpg"},{"html":"spotify.html","image":"spotify.png"},{"html":"temple run2.html","image":"temple run2.png"},{"html":"tube jumpers.html","image":"tube jumpers.jpg"},{"html":"tunnel rush.html","image":"tunnel rush.jpg"},{"html":"volly random.html","image":"volly random.jpg"},{"html":"vscode.html","image":"vscode.webp"},{"html":"wordle.html","image":"wordle.png"},{"html":"worlds hardest game.html","image":"worlds hardest game.jpg"},{"html":"youtube.html","image":"youtube.png"}];
const importedGameGrid=document.getElementById('importedGameGrid');
const importedGameSearch=document.getElementById('importedGameSearch');
function importedGameUrl(file){return encodeURI(file)}
function importedTitle(file){return file.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim().toUpperCase()}
function renderImportedGames(query=''){
  if(!importedGameGrid)return;
  const needle=query.trim().toLowerCase();
  const matches=importedGames.filter(game=>importedTitle(game.html).toLowerCase().includes(needle));
  const extraCards = document.querySelectorAll('#others .other-card');
  let count = matches.length;
  for (const card of extraCards) {
    card.hidden = !card.dataset.title.toLowerCase().includes(needle);
    if (!card.hidden) count++;
  }
  document.querySelector('.imported-games-count').textContent = count + (count === 1 ? ' GAME' : ' GAMES');
  importedGameGrid.innerHTML=matches.map((game,index)=>{const title=importedTitle(game.html);const gameUrl=importedGameUrl(game.html);return '<article class="game-card imported-game-card"><div class="card-art imported-art"><img class="game-preview" src="'+importedGameUrl(game.image)+'" alt="'+title+' preview" loading="lazy"></div><div class="card-body"><div class="card-top"><span class="game-tag">ALEXX743 / '+String(index+1).padStart(2,'0')+'</span><span class="card-arrow">↗</span></div><h3>'+title+'</h3><p>Play the imported game inside Pixel Playground.</p><button class="play-button" data-imported-game="'+gameUrl+'">PLAY INSIDE <span>→</span></button><small class="other-note">Local game · imported library</small></div></article>'}).join('');
  const empty=document.getElementById('importedGamesEmpty');
  if(empty)empty.hidden=count>0;
}
importedGameSearch?.addEventListener('input',event=>renderImportedGames(event.target.value));
importedGameGrid?.addEventListener('click', event => {
  const button = event.target.closest('[data-imported-game]');
  if (button) openExternalGame(button.dataset.importedGame, button.closest('article').querySelector('h3').textContent);
});
renderImportedGames();

