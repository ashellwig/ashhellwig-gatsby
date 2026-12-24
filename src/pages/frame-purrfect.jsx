// Copyright (C) 2024 Ash Hellwig
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as
// published by the Free Software Foundation, either version 3 of the
// License, or (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <http://www.gnu.org/licenses/>.

// React
import React from 'react'
import Helmet from 'react-helmet'
import { Link } from 'gatsby'

// Components, Pages, and Layout
import Layout from '../components/layout.jsx'
import ArticleFooter from '../components/ArticleFooter.jsx'

// Screenshots. Captured straight from the engine at 1920x1080 -- twice the
// game's 960x540 viewport -- so every source pixel is an exact 2x2 block. They
// are shown and linked at that size: no resized copy, because any scaling but
// an integer one turns the 32 px tiles to mush. Keep new shots above 10 kB;
// webpack inlines anything smaller as a data URI, and browsers refuse to
// navigate the top frame to a data URI, which would make the links dead.
import shotTitle from '../images/framepurrfect/title.png'
import shotGameplay from '../images/framepurrfect/gameplay.png'
import shotGameplayJump from '../images/framepurrfect/gameplay-jump.png'
import shotLeaderboard from '../images/framepurrfect/leaderboard.png'

import '../assets/css/frame-purrfect.css'

const SHOTS = [
  {
    src: shotTitle,
    alt: 'The Frame Purrfect title screen',
    caption: 'Title screen'
  },
  {
    src: shotGameplay,
    alt:
      'The cat, an orange tabby, standing on a mossy stone ledge part-way up' +
      ' level four, with spikes to its right and a heart to its left',
    caption: 'Level four: the staircase climb'
  },
  {
    src: shotGameplayJump,
    alt: 'The cat mid-leap between two ledges in level four',
    caption: 'Every gap is tuned to the edge of what the cat can clear'
  },
  {
    src: shotLeaderboard,
    alt:
      'The leaderboard screen listing the fastest full runs by total time,' +
      ' with a toggle between the global and local boards',
    caption: 'Leaderboard, with the local and global boards side by side'
  }
]

// --- DOWNLOADS ------------------------------------------------------------
// One button per entry, each opening in a new tab; an empty list falls back to a
// disabled "Coming soon" button. Downloads are served by itch.io, which hosts
// the Windows, macOS and Linux builds on a single page and picks the right one
// for the visitor -- so a single entry covers every platform. The GitHub
// releases are not linked: that repository is private.
const DOWNLOADS = [
  {
    label: 'Get it on itch.io',
    href: 'https://ashhellwig.itch.io/frame-purrfect'
  }
]
// --------------------------------------------------------------------------

const FramePurrfectPage = (props) => (
  <Layout location={props.location}>
    <Helmet
      title="Frame Purrfect — Ash Hellwig"
      meta={[
        {
          name: 'description',
          content:
            'Frame Purrfect is a fodian-style precision platformer built in' +
            ' Godot: play a cat, collect fish, and learn which half of each' +
            ' platform is actually safe.'
        },
        {
          name: 'keywords',
          content:
            'Frame Purrfect, Ash Hellwig, Godot, precision platformer,' +
            ' fodian, pixel art, indie game, cat game'
        }
      ]}
    />

    <article className="gamePage">
      {/* h1 rather than the article overlays' h2.major: this is a page of its
          own, and it carries no site header to hold the h1. */}
      <h1 className="major">Frame Purrfect</h1>
      <p className="gamePageTagline">Nine lives will not be enough.</p>

      <p>
        <b>Frame Purrfect</b> is a fodian-style precision platformer I am
        building in Godot. You play a cat, you collect fish, and you die. A lot.
        The first two levels teach you the jump arc; everything after that is
        built to take it away from you.
      </p>
      <p>
        The trick is that the platforms lie. Spikes sit on top of them, so only
        part of each ledge will actually hold you, and the gaps are tuned to the
        exact edge of what the cat can clear &mdash; some of them only go if you
        run off the ledge first and jump in mid-air. Level three is the
        checkpoint, and dying anywhere past it sends you all the way back there,
        so a late mistake costs you the whole hard stretch.
      </p>
      <ul>
        <li>
          <b>Five levels</b> &mdash; two to learn on, three to suffer through.
        </li>
        <li>
          <b>Runs are timed</b>, split by level, and a full playthrough is
          ranked by total time.
        </li>
        <li>
          <b>Accounts are optional.</b> The game is fully playable signed out
          and always keeps your times on your own machine; an account only adds
          the global board.
        </li>
        <li>
          <b>Two leaderboards</b> &mdash; your machine and the world, with a
          toggle between them. Sign up by email with a six-digit code, or sign
          in with Google.
        </li>
        <li>
          <b>A profile</b> &mdash; a short bio, and your pick of an orange tabby
          or a tortoiseshell.
        </li>
        <li>
          <b>Hand-drawn pixel art</b> at a 960&times;540 native resolution, with
          no anti-aliasing anywhere.
        </li>
      </ul>

      <h3>Screenshots</h3>
      <div className="gameShots">
        {SHOTS.map((shot) => (
          <a
            key={shot.caption}
            href={shot.src}
            className="image gameShot"
            target="_blank"
            rel="noreferrer"
          >
            <img src={shot.src} alt={shot.alt} />
            <div className="caption">{shot.caption}</div>
          </a>
        ))}
      </div>

      <h3>Download</h3>
      <div className="gameDownloads">
        {DOWNLOADS.length > 0 ? (
          DOWNLOADS.map((build) => (
            <a
              key={build.href}
              className="button"
              href={build.href}
              target="_blank"
              rel="noreferrer"
            >
              {build.label}
            </a>
          ))
        ) : (
          <button type="button" className="disabled" disabled>
            Coming soon
          </button>
        )}
      </div>
      <p className="gameDownloadsNote">
        Builds for Windows, macOS and Linux. They are not code-signed yet, so
        your computer may warn you the first time: on Windows choose{' '}
        <i>More info</i>, then <i>Run anyway</i>; on macOS right-click the app
        and choose <i>Open</i>.
      </p>

      <p>
        <Link to="/frame-purrfect/support">Support</Link> &middot;{' '}
        <Link to="/frame-purrfect/privacy">Privacy policy</Link> &mdash; what
        the game does with your information, which is nothing at all unless you
        choose to sign in.
      </p>

      <p>
        <Link to="/">&larr; Back to the rest of the site</Link>
      </p>

      <ArticleFooter />
    </article>

    <div id="bg"></div>
  </Layout>
)

export default FramePurrfectPage
