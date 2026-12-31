// DPC NYE 3-hole playoff (Rodney 2026-12-31). Everyone enters their own scores, no PIN, using the same open
// database permission as DPC scores: records under event 'dpc' with hole numbers 51+, which the main leaderboard,
// admin list and paper entry page skip (DPC has 10 holes). Records are only added; the newest one wins.
var PO_HOLES = [{n: 51, name: 'Big Hit', short: 'Big Hit', target: 35000, label: '35,000'},
                {n: 52, name: 'Stars', short: 'Stars', target: 45000, label: '45,000'},
                {n: 53, name: 'Medieval Madness', short: 'Medieval', target: 5000000, label: '5,000,000'}];
var PO_REMOVE = 59, PO_JOIN = 60;
function isPlayoffRecord(a){ return a.eventId === 'dpc' && a.hole >= 51; }
// All 'dpc' records -> [{key, name, s:[0,0,0]}] in the order players joined.
function playoffState(records){
  var by = {}, order = [];
  records.filter(function(a){ return isPlayoffRecord(a) && !a.void; })
    .sort(function(a, b){ return a.ts - b.ts || a.hole - b.hole; })
    .forEach(function(a){
      var p = by[a.playerKey];
      if (!p) { p = by[a.playerKey] = {key: a.playerKey, name: a.playerName, s: [0, 0, 0], inIt: false}; order.push(p); }
      if (a.hole === PO_JOIN) { p.inIt = true; p.name = a.playerName; }
      else if (a.hole === PO_REMOVE) { p.inIt = false; p.s = [0, 0, 0]; }
      else if (a.hole >= 51 && a.hole <= 53) p.s[a.hole - 51] = a.strokes;
    });
  return order.filter(function(p){ return p.inIt; });
}
function playoffSum(p){ return p.s.reduce(function(a, n){ return a + n; }, 0); }
function playoffThru(p){ return p.s.filter(Boolean).length; }
// Players in finishing order once everyone is done (join order until then, so rows don't jump), plus winner text.
function playoffResult(players){
  var done = players.length > 0 && players.every(function(p){ return playoffThru(p) === 3; });
  var list = players.slice(); if (done) list.sort(function(a, b){ return playoffSum(a) - playoffSum(b); });
  var win = done ? list.filter(function(p){ return playoffSum(p) === playoffSum(list[0]); }) : [];
  return {list: list, winners: win.map(function(p){ return p.key; }),
    text: !done ? '' : win.length === 1 ? '\ud83c\udfc6 ' + win[0].name + ' wins the playoff'
      : 'Playoff tie at ' + playoffSum(win[0]) + ': ' + win.map(function(p){ return p.name; }).join(' and ')};
}
// The box above the DPC leaderboard (phones and TV).
function drawPlayoffBox(box, players, tv){
  box.textContent = ''; box.hidden = !players.length;
  if (!players.length) return;
  box.style.cssText = 'border:3px solid #d9a441;border-radius:12px;padding:10px 12px;margin:0 0 14px;font-size:' + (tv ? '2vw' : '14px');
  var res = playoffResult(players);
  var title = document.createElement('div'); title.style.cssText = 'font-weight:800;margin-bottom:6px';
  title.textContent = res.text || 'NYE PLAYOFF \u00b7 LIVE';
  box.appendChild(title);
  var table = document.createElement('table'); table.style.cssText = 'width:100%;border-collapse:collapse;text-align:center';
  function row(cells, tag){
    var tr = document.createElement('tr');
    cells.forEach(function(c, i){ var td = document.createElement(tag); td.textContent = c; td.style.cssText = 'padding:3px 4px' + (i ? '' : ';text-align:left'); tr.appendChild(td); });
    table.appendChild(tr);
  }
  row(['Player'].concat(PO_HOLES.map(function(h){ return h.short; }), 'Total'), 'th');
  res.list.forEach(function(p){ row([p.name].concat(p.s.map(function(n){ return n || '\u2013'; }), playoffSum(p)), 'td'); });
  box.appendChild(table);
  if (!tv) { var a = document.createElement('a'); a.href = '/dpc/playoff/'; a.textContent = 'In the playoff? Enter your scores \u2192'; a.style.cssText = 'display:block;margin-top:8px;font-weight:700'; box.appendChild(a); }
}
