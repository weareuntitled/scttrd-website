import { down as down000000, up as up000000 } from './20260908_000000_add_shows_lineup'
import { down as down000001, up as up000001 } from './20260908_000001_add_link_cover_show_linkkind'
import { down as downRiderRequests, up as upRiderRequests } from './20260924_000000_add_rider_requests'
import { down as downReleases, up as upReleases } from './20260924_000002_add_releases'
import { down as downReleaseLockRelation, up as upReleaseLockRelation } from './20260925_000000_add_release_lock_relation'
import { down as downUsersApiKey, up as upUsersApiKey } from './20261008_000000_add_users_api_key'
import { down as downUsersApiKeyRepair, up as upUsersApiKeyRepair } from './20261008_000001_repair_users_api_key_columns'
import { down as downShowsDetails, up as upShowsDetails } from './20261009_000000_add_shows_details'
import { down as downNews, up as upNews } from './20261019_000000_add_news'
import { down as downFactsFooter, up as upFactsFooter } from './20261020_000000_add_facts_footer'
import {
  down as downUsersResetPasswordRequestedAt,
  up as upUsersResetPasswordRequestedAt,
} from './20261214_000000_add_users_reset_password_requested_at'

export const migrations = [
  { name: '20260908_000000_add_shows_lineup', up: up000000, down: down000000 },
  { name: '20260908_000001_add_link_cover_show_linkkind', up: up000001, down: down000001 },
  { name: '20260924_000000_add_rider_requests', up: upRiderRequests, down: downRiderRequests },
  { name: '20260924_000002_add_releases', up: upReleases, down: downReleases },
  { name: '20260925_000000_add_release_lock_relation', up: upReleaseLockRelation, down: downReleaseLockRelation },
  { name: '20261008_000000_add_users_api_key', up: upUsersApiKey, down: downUsersApiKey },
  { name: '20261008_000001_repair_users_api_key_columns', up: upUsersApiKeyRepair, down: downUsersApiKeyRepair },
  { name: '20261009_000000_add_shows_details', up: upShowsDetails, down: downShowsDetails },
  { name: '20261019_000000_add_news', up: upNews, down: downNews },
  { name: '20261020_000000_add_facts_footer', up: upFactsFooter, down: downFactsFooter },
  {
    name: '20261214_000000_add_users_reset_password_requested_at',
    up: upUsersResetPasswordRequestedAt,
    down: downUsersResetPasswordRequestedAt,
  },
]
