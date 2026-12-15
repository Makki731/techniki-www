function szkic(p) {
  let dane = [];
  const div = document.getElementById('widzet');

  p.setup = async function () {
    dane = await p.loadJSON('dane.json');
    p.createCanvas(div.clientWidth, dane.length * 60 + 10);
    p.textSize(16);
    opis();
  };

  p.draw = function () {
    p.background('#2d351e');
    for (let i = 0; i < dane.length; i++) {
      const w = dane[i];
      const y = i * 60 + 10;
      p.noStroke();
      p.fill(255);
      p.text(w.miejsce + ' · ' + w.data + ' · wolne: ' + (w.miejsca - w.zajete), 10, y + 16);
      for (let j = 0; j < w.miejsca; j++) {
        if (j < w.zajete) {
          p.noStroke();
          p.fill('#f97028');
          if (w.jade && j == w.zajete - 1) p.fill(255);
        } else {
          p.stroke('#a39787');
          p.noFill();
        }
        p.circle(22 + j * 30, y + 38, 24);
      }
    }
  };

  p.mousePressed = function () {
    const w = dane[p.floor((p.mouseY - 10) / 60)];
    if (!w || p.mouseX < 0 || p.mouseX > p.width) return;
    if (w.jade) {
      w.jade = false;
      w.zajete--;
    } else if (w.zajete < w.miejsca) {
      w.jade = true;
      w.zajete++;
    }
    opis();
  };

  p.windowResized = function () {
    p.resizeCanvas(div.clientWidth, p.height);
  };

  function opis() {
    let t = '';
    for (const w of dane) {
      t += w.miejsce + ': wolne ' + (w.miejsca - w.zajete) + ' z ' + w.miejsca + '. ';
      if (w.jade) t += 'Jedziesz. ';
    }
    document.getElementById('widzet-opis').textContent = t;
  }
}

new p5(szkic, 'widzet');