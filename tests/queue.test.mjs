import assert from "node:assert/strict";
import { test } from "node:test";
import { JSDOM } from "jsdom";
import { startQueueConversion } from "../src/queue.ts";

test("simplifies queued tracks when the panel opens and updates", async t => {
  const { window } = new JSDOM('<aside></aside><span data-encore-id="listRowTitle">其他歌曲</span>', {
    pretendToBeVisual: true,
  });
  const doc = window.document;
  const stop = startQueueConversion(doc);
  t.after(() => { stop(); window.close(); });

  const sidebar = doc.querySelector("aside");
  sidebar.innerHTML = `<div class="Gvk66fhrMQY_xPTVkr4S">
    <h2>接著播放 <a href="/playlist/1">最愛歌單</a></h2>
    <div role="row">
      <span data-encore-id="listRowTitle"><span>愛情轉移</span></span>
      <a href="/artist/1">陳奕迅</a><button>移除歌曲</button>
    </div>
  </div>`;
  const title = sidebar.querySelector('[data-encore-id="listRowTitle"] span');
  const artist = sidebar.querySelector('a[href="/artist/1"]');
  const settle = () => new Promise(resolve => window.requestAnimationFrame(() => window.requestAnimationFrame(resolve)));
  await settle();
  assert.equal(title.textContent, "爱情转移");
  assert.equal(artist.textContent, "陈奕迅");
  assert.equal(sidebar.querySelector('h2 a').textContent, "最爱歌单");
  assert.equal(sidebar.querySelector("button").textContent, "移除歌曲");
  assert.equal(doc.body.lastElementChild.textContent, "其他歌曲");

  title.firstChild.data = "聽海";
  artist.firstChild.data = "張惠妹";
  await settle();
  assert.equal(title.textContent, "听海");
  assert.equal(artist.textContent, "张惠妹");
  assert.equal(sidebar.querySelector('a[href="/artist/1"]'), artist);
});
