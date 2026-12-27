const assert = require("node:assert/strict");
const { JSDOM, VirtualConsole } = require(
  "C:/Users/CHZ/Documents/Codex/2026-10-28/wo-x/.tools/jsdom-test/node_modules/jsdom"
);

const PAGE_URL =
  process.env.PAGE_URL || "http://127.0.0.1:4173/docs/index.html";
const STORAGE_KEY = "pan-eye-opportunities-v3";
const SELECTED_KEY = "pan-eye-opportunities-selected-v3";

async function loadApp(seed = null) {
  const html = await fetch(PAGE_URL).then((response) => response.text());
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on("jsdomError", (error) => errors.push(error.message));

  const dom = new JSDOM(html, {
    url: PAGE_URL,
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true,
    virtualConsole,
    beforeParse(window) {
      window.matchMedia = () => ({
        matches: false,
        addListener() {},
        removeListener() {},
        addEventListener() {},
        removeEventListener() {}
      });
      window.IntersectionObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
      window.HTMLElement.prototype.scrollIntoView = () => {};
      window.confirm = () => true;
      if (seed) {
        window.localStorage.setItem(STORAGE_KEY, seed.storage);
        window.localStorage.setItem(SELECTED_KEY, seed.selected);
      }
    }
  });

  await new Promise((resolve) => dom.window.addEventListener("load", resolve, { once: true }));
  await new Promise((resolve) => setTimeout(resolve, 250));
  return { dom, errors };
}

function input(window, element, value) {
  element.value = value;
  element.dispatchEvent(new window.Event("input", { bubbles: true }));
  element.dispatchEvent(new window.Event("change", { bubbles: true }));
}

async function main() {
  const { dom, errors } = await loadApp();
  const { window } = dom;
  const document = window.document;

  document.querySelector('[data-view="opportunities"]').click();
  assert.equal(document.getElementById("view-opportunities").hidden, false);
  assert.match(document.getElementById("pageTitle").textContent, /机会推演/);
  assert.equal(
    document.getElementById("opportunityLayout").classList.contains("is-empty"),
    true
  );

  document.getElementById("opportunityNewEvent").click();
  assert.equal(document.getElementById("opportunityPoolPanel").hidden, false);
  const poolStocks = document.querySelectorAll("[data-pool-stock]");
  assert.ok(poolStocks.length >= 2, "limit-up pool should contain stocks");
  poolStocks[0].click();
  assert.match(
    document.getElementById("opportunityScenarioFeedback").textContent,
    /条件 A/
  );
  document.querySelectorAll("[data-pool-stock]")[1].click();
  const scenarioRows = document.querySelectorAll(".opportunity-scenario-row");
  assert.equal(scenarioRows.length, 2);
  assert.match(
    document.getElementById("opportunityScenarioFeedback").textContent,
    /双条件已建立/
  );
  assert.equal(document.getElementById("opportunityPoolSelectedCount").textContent, "2");
  assert.equal(document.getElementById("opportunityCreateFromPool").disabled, false);
  document.getElementById("opportunityCreateFromPool").click();

  assert.equal(document.getElementById("opportunityEditor").hidden, false);
  assert.equal(
    document.getElementById("opportunityLayout").classList.contains("is-empty"),
    false
  );
  assert.equal(document.querySelectorAll(".decision-condition-card").length, 2);
  assert.equal(document.querySelectorAll(".decision-result-card").length, 3);
  assert.match(
    document.querySelector(".decision-result-card.is-active strong").textContent,
    /双强共振/
  );
  assert.deepEqual(
    [...document.querySelectorAll(".opportunity-stage-heading strong")].map(
      (node) => node.textContent.trim()
    ),
    ["预演", "三种结果"]
  );
  assert.equal(
    document.getElementById("opportunityEventReasoning").placeholder,
    "理由..."
  );
  assert.equal(document.querySelector(".opportunity-empty p"), null);
  assert.equal(document.querySelectorAll(".opportunity-card").length, 2);
  assert.equal(
    [...document.querySelectorAll(".opportunity-card-body")].every(
      (body) => body.hidden
    ),
    true
  );
  input(
    window,
    document.getElementById("opportunityEventReasoning"),
    "高位核心若继续被承接，同时同身位淘汰，资金会转向核心确认、断板修复或板块扩散。"
  );

  document
    .querySelector('[data-condition="b"][data-outcome="break"]')
    .click();
  assert.match(
    document.querySelector(".decision-result-card.is-active strong").textContent,
    /竞争分化/
  );
  document
    .querySelector('[data-condition="a"][data-outcome="break"]')
    .click();
  assert.match(
    document.querySelector(".decision-result-card.is-active strong").textContent,
    /梯队退潮/
  );
  document
    .querySelector('[data-condition="a"][data-outcome="promote"]')
    .click();
  document
    .querySelector('[data-condition="b"][data-outcome="promote"]')
    .click();
  assert.match(
    document.querySelector(".decision-result-card.is-active strong").textContent,
    /双强共振/
  );

  document.querySelector('[data-path-template="emotion"]').click();
  let cards = document.querySelectorAll(".opportunity-card");
  assert.equal(cards.length, 3);
  assert.equal(
    document.querySelectorAll(".opportunity-card-body:not([hidden])").length,
    1
  );

  input(window, cards[0].querySelector('[data-opportunity-field="targets"]'), "选中核心票");
  input(window, cards[0].querySelector('[data-opportunity-field="trigger"]'), "竞价强且承接稳定。");
  input(window, cards[0].querySelector('[data-opportunity-field="invalidation"]'), "低开且板块转弱。");
  cards[0].querySelector('[data-opportunity-status="confirmed"]').click();

  cards = document.querySelectorAll(".opportunity-card");
  input(window, cards[1].querySelector('[data-opportunity-field="verification"]'), "板块内部出现新的涨停响应。");
  cards[1].querySelector('[data-opportunity-status="confirmed"]').click();

  cards = document.querySelectorAll(".opportunity-card");
  cards[2].querySelector('[data-opportunity-status="invalid"]').click();

  await new Promise((resolve) => setTimeout(resolve, 400));
  const stored = window.localStorage.getItem(STORAGE_KEY);
  const selected = window.localStorage.getItem(SELECTED_KEY);
  const state = JSON.parse(stored);
  assert.equal(state.events.length, 1);
  assert.equal(state.events[0].selectedStocks.length, 2);
  assert.equal(state.events[0].dimensions.length, 2);
  assert.equal(
    state.events[0].dimensions[0].boardHeight,
    state.events[0].dimensions[1].boardHeight
  );
  assert.equal(state.events[0].results.length, 3);
  assert.deepEqual(state.events[0].activeOutcomes, { a: "promote", b: "promote" });
  assert.match(state.events[0].reasoning, /资金会转向/);
  assert.equal(state.events[0].results[0].actions.length, 3);
  assert.equal(state.events[0].results[0].actions[0].status, "confirmed");
  assert.equal(state.events[0].results[0].actions[2].status, "invalid");
  assert.match(state.events[0].title, /2×2 决策链/);

  dom.window.close();

  const reloaded = await loadApp({ storage: stored, selected });
  const reloadDocument = reloaded.dom.window.document;
  reloadDocument.querySelector('[data-view="opportunities"]').click();
  assert.equal(reloadDocument.querySelectorAll(".opportunity-event-item").length, 1);
  assert.equal(reloadDocument.querySelectorAll(".decision-result-card").length, 3);
  assert.equal(reloadDocument.querySelectorAll(".opportunity-card").length, 3);
  assert.equal(
    reloadDocument.querySelector('[data-opportunity-status="confirmed"]').classList.contains("is-active"),
    true
  );

  const nextDayState = JSON.parse(stored);
  nextDayState.events[0].sourceDate = "2000-01-01";
  const allStoredActions = nextDayState.events[0].results.flatMap(
    (result) => result.actions
  );
  allStoredActions.forEach((action) => {
    action.status = "confirmed";
  });
  allStoredActions[0].status = "pending";
  const nextDay = await loadApp({
    storage: JSON.stringify(nextDayState),
    selected
  });
  const nextDocument = nextDay.dom.window.document;
  nextDocument.querySelector('[data-view="opportunities"]').click();
  assert.match(nextDocument.getElementById("opportunityPendingCount").textContent, /1 条待验证/);
  assert.equal(nextDocument.querySelectorAll(".opportunity-verification-item").length, 1);

  nextDocument.querySelector(".opportunity-verification-item").click();
  nextDocument
    .querySelector('[data-opportunity-status="invalid"]')
    .click();
  await new Promise((resolve) => setTimeout(resolve, 50));
  assert.match(nextDocument.getElementById("opportunityPendingCount").textContent, /0 条待验证/);
  nextDocument.getElementById("opportunityDeleteEvent").click();
  await new Promise((resolve) => setTimeout(resolve, 50));
  assert.equal(
    nextDocument.getElementById("opportunityLayout").classList.contains("is-empty"),
    true
  );
  assert.equal(nextDocument.getElementById("opportunityEditor").hidden, true);

  reloaded.dom.window.close();
  nextDay.dom.window.close();
  assert.deepEqual(errors, []);
  assert.deepEqual(reloaded.errors, []);
  assert.deepEqual(nextDay.errors, []);

  console.log(JSON.stringify({
    selectedFromLimitUpPool: true,
    eventContextGenerated: true,
    independentPathsCreated: 3,
    persistedAfterReload: true,
    nextDayVerificationQueue: true,
    statusVerification: true,
    scriptErrors: 0
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
