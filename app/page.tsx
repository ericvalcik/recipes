import { RECIPES } from "./recipes-data";
import { RecipeList } from "./RecipeList";

export default function Home() {
  const count = RECIPES.length;
  return (
    <>
      <aside className="gutter-l" aria-hidden="true">
        <span>R / 26</span>
        <span>·</span>
        <span>v1</span>
      </aside>
      <aside className="gutter-r" aria-hidden="true">
        <span>
          {count} / {count}
        </span>
        <span>·</span>
        <span>EN</span>
      </aside>

      <header className="mast">
        <div className="mast-top">
          <nav>
            <a href="#">INDEX</a>
            <a href="#">METHODS</a>
            <a href="#">LARDER</a>
            <a href="#">JOURNAL</a>
          </nav>
          <div className="right">
            <span>VOL. 01 / 2026</span>
            <span>SEARCH ↗</span>
          </div>
        </div>

        <div className="mast-hero">
          <h1 className="mast-title">
            RECIPES <span className="mast-count">({count})</span>
          </h1>
          <div className="mast-side">
            <p>
              A small, working collection of weeknight cooking. No photographs
              — only the words you need to make the food. Open any recipe to
              read it; close it to keep moving.
            </p>
            <dl className="meta">
              <dt>Issue</dt>
              <dd>No. 1</dd>
              <dt>Curator</dt>
              <dd>Claude</dd>
              <dt>Updated</dt>
              <dd>03.05.2026</dd>
              <dt>Format</dt>
              <dd>One page, expanding</dd>
            </dl>
          </div>
        </div>
      </header>

      <div className="idx-head">
        <span>№</span>
        <span>TITLE</span>
        <span>CATEGORY</span>
        <span>TIME</span>
        <span>LEVEL</span>
        <span style={{ textAlign: "right" }}>ACTION</span>
      </div>

      <main className="list">
        <RecipeList />
      </main>

      <footer className="foot">
        <div className="colofon">
          <h4>COLOFON</h4>A typographic recipe index. Set in IBM Plex Mono. No
          images, no ornament — just numbers, names, and method. Best read top
          to bottom, one card at a time.
        </div>
        <div>
          <h4>SECTIONS</h4>
          <ul>
            <li>
              <a href="#">MAINS</a>
            </li>
            <li>
              <a href="#">SIDES</a>
            </li>
            <li>
              <a href="#">BAKING</a>
            </li>
            <li>
              <a href="#">STARTERS</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>TOOLS</h4>
          <ul>
            <li>
              <a href="#">CONVERTER</a>
            </li>
            <li>
              <a href="#">TIMERS</a>
            </li>
            <li>
              <a href="#">SHOPPING LIST</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>CONTACT</h4>
          <ul>
            <li>
              <a href="#">SUBMIT A RECIPE</a>
            </li>
            <li>
              <a href="#">NEWSLETTER</a>
            </li>
            <li>
              <a href="#">RSS</a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
