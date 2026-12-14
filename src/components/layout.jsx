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
import PropTypes from 'prop-types'
import Helmet from 'react-helmet'
import { StaticQuery, graphql } from 'gatsby'

import GamePromoBadge from './GamePromoBadge.jsx'

import '../assets/scss/main.scss'

const GAME_PATH = '/frame-purrfect'

const Layout = ({ children, location }) => {
  // The badge is a link to the game page, so it is pointless once you are on
  // it. Pages that do not pass `location` (404) still get it.
  const pathname = location ? location.pathname : ''
  const showGameBadge = !pathname.startsWith(GAME_PATH)

  let content

  if (pathname === '/') {
    content = <div>{children}</div>
  } else {
    content = (
      // hasGameBadge keeps a phone's top corner clear for the badge, which
      // moves up there when the viewport is too narrow for the footer.
      <div
        id="wrapper"
        className={showGameBadge ? 'page hasGameBadge' : 'page'}
      >
        <div>{children}</div>
      </div>
    )
  }

  return (
    <StaticQuery
      query={graphql`
        query SiteTitleQuery {
          site {
            siteMetadata {
              title
              description
            }
          }
        }
      `}
      render={data => (
        <>
          <Helmet
            title={data.site.siteMetadata.title}
            meta={[
              {
                name: 'description',
                content: data.site.siteMetadata.description
              },
              {
                name: 'keywords',
                content:
                  'Ash Hellwig, systems engineer, cloud engineer, Python developer, CMMC, NIST SP 800-171, DFARS 7012, CUI, ITAR, GCC High, Proofpoint, Exchange, Entra ID, PowerShell, Colorado'
              }
            ]}
          >
            <html lang="en" />
          </Helmet>
          {content}
          {showGameBadge && <GamePromoBadge />}
        </>
      )}
    />
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired
}

export default Layout
