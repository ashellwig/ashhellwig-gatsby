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

import '../../assets/css/legal-page.css'

// --- KEEP IN STEP ---------------------------------------------------------
// The source of truth for this text is PRIVACY.md in the game's own
// repository (github.com/ashellwig/frame_purrfect), which was written against
// what the game's source actually does. This page is a hand-rendered copy
// because the site has no markdown transformer installed, and adding one for a
// single page is not worth the dependency.
//
// So: if the policy changes, change it in PRIVACY.md FIRST and then mirror it
// here. A policy that says two different things in two places is worse than one
// that is merely out of date.
//
// This URL is the one filed in App Store Connect under App Privacy. Moving the
// page means editing the App Store listing, so keep the route stable.
// --------------------------------------------------------------------------

const LAST_UPDATED = '23 December 2026'
const CONTACT = 'privacy@ashhellwig.com'

// What is stored on the player's own device, with no account involved.
const LOCAL_FILES = [
  {
    file: 'leaderboard.json',
    holds:
      'your own completed runs — the name you typed, total time, per-level' +
      ' splits, pickups collected, and the date'
  },
  {
    file: 'settings.json',
    holds:
      'which cat coat you picked, and how many times you have pressed Start' +
      ' Game'
  }
]

// What reaches the backend, but only once you choose to sign in.
const ACCOUNT_DATA = [
  {
    what: 'Email address',
    why: 'To create the account, confirm it is yours, and let you sign back in',
    from: 'You type it'
  },
  {
    what: 'Password',
    why:
      'To sign you in. Stored only as a secure hash, never as the password' +
      ' itself',
    from: 'You type it'
  },
  {
    what: 'Account identifier',
    why: 'To tie your run to your account',
    from: 'Generated for you'
  },
  {
    what: 'Display name',
    why:
      'Shown beside your time on the leaderboard. Up to 12 characters. It' +
      ' does not have to be your real name, and we recommend it is not',
    from: 'You type it after finishing a run'
  },
  {
    what: 'Total time, per-level times, pickup count',
    why: 'This is the leaderboard entry',
    from: 'Recorded as you play'
  },
  {
    what: 'Bio and cat coat',
    why: 'Optional profile details you can set and change',
    from: 'You type or choose them'
  },
  {
    what: 'Google account identity',
    why:
      'Only if you choose “Sign in with Google” instead of an email and' +
      ' password',
    from: 'Google, with your permission'
  }
]

const PrivacyPage = (props) => (
  <Layout location={props.location}>
    <Helmet
      title="Frame Purrfect Privacy Policy — Ash Hellwig"
      meta={[
        {
          name: 'description',
          content:
            'What Frame Purrfect does with your information. You can play the' +
            ' whole game without an account, and signing in only adds the' +
            ' global leaderboard.'
        },
        {
          name: 'keywords',
          content:
            'Frame Purrfect, privacy policy, Ash Hellwig, data protection,' +
            ' account deletion'
        }
      ]}
    />

    <article className="legalPage">
      <h1 className="major">Privacy Policy</h1>
      <p className="legalPageUpdated">
        Frame Purrfect &middot; Last updated {LAST_UPDATED}
      </p>

      <p>
        Frame Purrfect is made by Ash Hellwig. This policy explains what the
        game does with your information. It covers the game on iOS, Windows,
        macOS and Linux.
      </p>

      <div className="legalPageSummary">
        <p>
          The short version:{' '}
          <b>you can play the whole game without giving us anything.</b> Signing
          in is optional, and the only reason to do it is to put your times on
          the global leaderboard.
        </p>
      </div>

      <h3>If you do not sign in</h3>
      <p>
        Nothing leaves your device. The game sends no information anywhere
        &mdash; no analytics, no crash reports, no advertising, no identifiers
        of any kind.
      </p>
      <p>Two files are written on your own device and are never uploaded:</p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>File</th>
              <th>What is in it</th>
            </tr>
          </thead>
          <tbody>
            {LOCAL_FILES.map((row) => (
              <tr key={row.file}>
                <td data-label="File">
                  <code>{row.file}</code>
                </td>
                <td data-label="What is in it">{row.holds}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Deleting the game deletes both.</p>

      <h3>If you choose to sign in</h3>
      <p>
        Signing in creates an account so your best run can be ranked against
        other players. From that point the following is stored on our backend:
      </p>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Information</th>
              <th>Why</th>
              <th>Where it comes from</th>
            </tr>
          </thead>
          <tbody>
            {ACCOUNT_DATA.map((row) => (
              <tr key={row.what}>
                <td data-label="Information">{row.what}</td>
                <td data-label="Why">{row.why}</td>
                <td data-label="Where it comes from">{row.from}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        We keep one row per player: your personal best. Submitting a slower run
        does not add a second entry.
      </p>

      <h4>What we do not do</h4>
      <ul>
        <li>
          We do <b>not</b> track you across other apps or websites. Nothing in
          the game asks for permission to do so, and there is no advertising
          identifier in it.
        </li>
        <li>
          We do <b>not</b> run analytics, telemetry or crash reporting.
        </li>
        <li>
          We do <b>not</b> show adverts.
        </li>
        <li>
          We do <b>not</b> sell, rent or share your information with anyone for
          their own purposes.
        </li>
        <li>
          We do <b>not</b> collect your location, contacts, photos, camera,
          microphone, health data, or any payment details. The game asks for
          none of these permissions.
        </li>
      </ul>

      <h4>Who else handles it</h4>
      <p>
        These are service providers acting on our instructions, not independent
        recipients:
      </p>
      <ul>
        <li>
          <b>Supabase</b> hosts the database and the sign-in system. Like any
          hosted service, their servers see the IP address and timestamp of each
          request.
        </li>
        <li>
          <b>Brevo</b> delivers the confirmation and sign-in emails, so it
          handles your email address to send them.
        </li>
        <li>
          <b>Google</b> is involved only if you use Google sign-in, and only to
          confirm who you are.
        </li>
        <li>
          <b>Apple</b> distributes the iOS version and <b>itch.io</b> the
          desktop versions. They handle downloads and purchases under their own
          privacy policies; neither receives anything from inside the game.
        </li>
      </ul>

      <h4>Legal basis, if you are in the UK or EEA</h4>
      <p>
        We handle this information to provide a service you asked for &mdash;
        the leaderboard &mdash; which is performance of a contract. Where the
        game is free and you simply chose to sign in, our basis is your consent,
        which you can withdraw at any time by deleting your account.
      </p>

      <h3>How long it is kept</h3>
      <p>
        Your account and your best run are kept until you ask us to delete them.
        There is no automatic expiry: a leaderboard that forgot its records
        would not be much of a leaderboard.
      </p>

      <h3>Deleting your account</h3>
      <p>
        <b>In the game:</b> Profile &rarr; <b>Delete Account</b>, then confirm.
        This removes the account, its leaderboard entry and its profile
        immediately. It cannot be undone and your time disappears from the
        board.
      </p>
      <p>
        If you would rather ask us, email <b>{CONTACT}</b> from the address on
        the account and we will do it within 30 days.
      </p>
      <p>
        Deleting the game from your device does not delete the account, because
        the account lives on the server. It does delete the local files listed
        above.
      </p>

      <h3>Your rights</h3>
      <p>
        You can ask us to show you what we hold about you, correct it, or delete
        it. Depending on where you live you may also have the right to object to
        how it is handled, to ask for a copy in a portable form, or to complain
        to your data protection regulator &mdash; in the UK, the Information
        Commissioner&rsquo;s Office. Write to the address above and we will
        respond within 30 days.
      </p>
      <p>
        You can change your bio, cat coat and email address yourself from the
        game&rsquo;s Profile screen at any time, and your display name by typing
        a different one the next time you finish a run.
      </p>

      <h3>Children</h3>
      <p>
        Frame Purrfect is not directed at children and we do not knowingly
        collect anything from a child under 13. If you believe a child has
        created an account, write to the address above and we will delete it.
      </p>

      <h3>Security</h3>
      <p>
        Connections to the backend use HTTPS. Passwords are stored as hashes.
        The leaderboard table cannot be written to directly by the game at all:
        submissions go through a server-side function that validates them, and a
        player can read only their own profile. No reasonable measure makes a
        system perfectly secure, and we do not claim otherwise.
      </p>

      <h3>Changes</h3>
      <p>
        If this policy changes materially we will update the date at the top
        and, where the change affects information already collected, say so in
        the game&rsquo;s release notes.
      </p>

      <h3>Contact</h3>
      <p>
        <b>{CONTACT}</b>
      </p>

      <p>
        <Link to="/frame-purrfect">&larr; Back to Frame Purrfect</Link>
      </p>

      <ArticleFooter />
    </article>

    <div id="bg"></div>
  </Layout>
)

export default PrivacyPage
