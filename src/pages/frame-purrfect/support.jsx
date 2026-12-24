// Copyright (C) 2026 Ash Hellwig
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
import Layout from '../../components/layout.jsx'
import ArticleFooter from '../../components/ArticleFooter.jsx'
import ContactForm from '../../components/ContactForm.jsx'

import '../../assets/css/legal-page.css'

// This is the Support URL filed in App Store Connect, so keep the route
// stable. App Review guideline 1.5 expects it to offer an easy way to reach the
// developer: the form at the bottom is the same Netlify "contact" form the home
// page uses.
//
// The answers describe what the game actually does. If a menu, a rule or the
// sign-up flow changes in the game, change it here too.
const CONTACT = 'support@ashhellwig.com'

const SupportPage = (props) => (
  <Layout location={props.location}>
    <Helmet
      title="Frame Purrfect Support — Ash Hellwig"
      meta={[
        {
          name: 'description',
          content:
            'Help with Frame Purrfect: controls, accounts, sign-up codes, the' +
            ' leaderboard, deleting your account, and how to get in touch.'
        }
      ]}
    />

    <article className="legalPage">
      <h1 className="major">Support</h1>
      <p className="legalPageUpdated">Frame Purrfect</p>

      <div className="legalPageSummary">
        <p>
          Something broken, or stuck on something not answered here? Use the{' '}
          <a href="#contact-us">form below</a> or email{' '}
          <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. Telling me your device,
          the level you were on and what the screen said helps a lot.
        </p>
      </div>

      <h3>Playing</h3>
      <h4>What are the controls?</h4>
      <ul>
        <li>
          <b>iPhone and iPad:</b> the on-screen Left, Right, Jump and Pause
          buttons.
        </li>
        <li>
          <b>Keyboard:</b> <code>A</code>/<code>D</code> or the arrow keys to
          move, <code>Space</code>, <code>W</code> or <code>Up</code> to jump,{' '}
          <code>Esc</code> to pause.
        </li>
        <li>
          <b>Controller:</b> the D-pad or left stick to move and the bottom face
          button to jump.
        </li>
      </ul>

      <h4>Why did dying send me back several levels?</h4>
      <p>
        That is on purpose. Level three is a checkpoint: dying on levels four or
        five sends you back to it.
      </p>

      <h4>What do the timer and RUN number mean?</h4>
      <p>
        The timer is your whole run, including time lost to deaths, and it
        starts again only when you press Start Game. RUN is how many times you
        have pressed Start Game on this device.
      </p>

      <h4>How do I turn the music off?</h4>
      <p>
        Pause the game and switch <b>Music</b> off. If you are signed in, the
        same switch is on the Profile screen. Sound effects stay on.
      </p>

      <h4>I cannot hear anything.</h4>
      <p>
        Check the volume and the Music switch on the pause screen. If it is
        still silent on an iPhone, update to the newest version of the game:
        early versions were muted by the ring/silent switch.
      </p>

      <h3>Accounts and the leaderboard</h3>
      <h4>Do I need an account?</h4>
      <p>
        No. The whole game is playable without one, and your times are saved on
        your device. An account only adds your best run to the global
        leaderboard.
      </p>

      <h4>My sign-up code has not arrived.</h4>
      <p>
        It comes from <code>no-reply@ashhellwig.com</code>. Check your spam
        folder, then press <b>Resend</b> on the code screen. Enter the digits
        exactly as they appear in the email.
      </p>

      <h4>What does my password need?</h4>
      <p>
        At least 8 characters, with a lowercase letter, a capital letter, a
        number and a symbol.
      </p>

      <h4>I forgot my password.</h4>
      <p>
        There is no reset button in the game yet. Get in touch from the address
        on your account and I will help.
      </p>

      <h4>My run is not on the global board.</h4>
      <p>
        You need to be signed in when you press <b>Save Run</b> at the end of a
        playthrough. The board keeps one entry per player, your fastest, so a
        slower run will not replace it. If the game showed an error when saving,
        send me the wording.
      </p>

      <h3>Deleting your account</h3>
      <p>
        Sign in, open <b>Profile</b>, press <b>Delete Account</b>, then{' '}
        <b>Really Delete</b>. This removes your account, leaderboard entry and
        profile immediately and cannot be undone. If your copy of the game has
        no Delete Account button, ask through the form or by email from the
        address on your account and I will delete it within 30 days.
      </p>
      <p>
        The <Link to="/frame-purrfect/privacy">privacy policy</Link> explains
        what is stored and why.
      </p>

      <h3 id="contact-us">Contact</h3>
      <p>
        Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a>, or send a message
        here and put <i>Frame Purrfect</i> in the reason field.
      </p>
      <ContactForm />

      <p>
        <Link to="/frame-purrfect">&larr; Back to Frame Purrfect</Link>
      </p>

      <ArticleFooter />
    </article>

    <div id="bg"></div>
  </Layout>
)

export default SupportPage
