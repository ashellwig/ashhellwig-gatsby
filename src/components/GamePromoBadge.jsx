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

import React from 'react'
import { Link } from 'gatsby'

import '../assets/css/game-promo-badge.css'

// Persistent corner call-to-action, rendered from the shared layout so it sits
// on every page. Styled as the theme's own button rather than something new --
// the only borrowed note is the gold dot, which is the game's accent colour.
export default function GamePromoBadge() {
  return (
    <Link
      to="/frame-purrfect/"
      className="button gamePromoBadge"
      aria-label="Try my new game, Frame Purrfect"
    >
      <span className="gamePromoBadgeDot" aria-hidden="true"></span>
      {/* The full sentence does not fit beside a phone's screen edge, so a
          shorter one takes over there. The link's aria-label carries the full
          wording either way, so screen readers read one thing. */}
      <span className="gamePromoBadgeLong">Try my new game, Frame Purrfect</span>
      <span className="gamePromoBadgeShort">Play Frame Purrfect</span>
    </Link>
  )
}
