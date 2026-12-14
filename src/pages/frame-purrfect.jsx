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

// Screenshots. Captured straight from the engine at 1536x864 -- four times the
// game's 384x216 viewport -- so every source pixel is an exact 4x4 block. The
// thumbnails are those images halved twice with nearest-neighbour, which is
// still exact. Any other scaling turns the 16 px tiles to mush.
import shotTitleThumb from '../images/framepurrfect/title-thumb.png'
import shotGameplayThumb from '../images/framepurrfect/gameplay-thumb.png'
import shotLeaderboardThumb from '../images/framepurrfect/leaderboard-thumb.png'

import '../assets/css/frame-purrfect.css'

// The 1536x864 originals live in static/ rather than being imported: webpack
// inlines anything under 10 kB as a data URI, and browsers refuse to navigate
// the top frame to a data URI, so an imported original would be a dead link.
const SHOTS = [
  {
    full: '/framepurrfect/title.png',
    thumb: shotTitleThumb,
    alt: 'The Frame Purrfect title screen',
    caption: 'Title screen'
  },
  {
    full: '/framepurrfect/gameplay.png',
    thumb: shotGameplayThumb,
    alt:
      'The cat part-way up level four, a spike one tile to the right and a' +
      ' heart one tile to the left',
    caption: 'Level four: the staircase climb'
  },
  {
    full: '/framepurrfect/leaderboard.png',
    thumb: shotLeaderboardThumb,
    alt: 'The leaderboard screen listing the fastest full runs by total time',
    caption: 'Leaderboard, local and global'
  }
]

// --- DOWNLOADS ------------------------------------------------------------
// Nothing is built yet, so the page shows a disabled "Coming soon" button.
// This is the seam: add one entry per platform here and the real buttons
// replace the placeholder with no other change to this file.
//
//   { label: 'macOS (Apple silicon)', href: '/downloads/frame-purrfect-mac.zip' }
//
const DOWNLOADS = []
// --------------------------------------------------------------------------

const FramePurrfectPage = props => (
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
          <b>Two leaderboards</b> &mdash; a local one that needs no account, and
          a global one for anyone who signs up.
        </li>
        <li>
          <b>Hand-drawn pixel art</b> at a 384&times;216 native resolution, with
          no anti-aliasing anywhere.
        </li>
      </ul>

      <h3>Screenshots</h3>
      <div className="gameShots">
        {SHOTS.map(shot => (
          <a
            key={shot.caption}
            href={shot.full}
            className="image gameShot"
            target="_blank"
            rel="noreferrer"
          >
            <img src={shot.thumb} alt={shot.alt} />
            <div className="caption">{shot.caption}</div>
          </a>
        ))}
      </div>

      <h3>Download</h3>
      <div className="gameDownloads">
        {DOWNLOADS.length > 0 ? (
          DOWNLOADS.map(build => (
            <a key={build.href} className="button" href={build.href} download>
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
        There is nothing to hand out yet &mdash; it is still being built, and
        the levels are still being made worse. Builds for macOS, Windows and
        Linux will land here when there is something worth playing.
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
