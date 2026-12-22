import { config } from '../../config/config.js'

const btmsClientId = config.get('clients.btms.id')
const btmsClientSecret = config.get('clients.btms.secret')
const callbackBtmsUrl = config.get('clients.btms.callbackBaseUrl')

export const clients = [
  {
    id: btmsClientId,
    secret: btmsClientSecret,
    redirectURIs: [
      `${callbackBtmsUrl}/signin-entra-id`
    ],
    scopes: [
      'openid',
      'profile',
      'email',
      'offline_access'
    ],
    postLogoutRedirectURIs: [
      `${callbackBtmsUrl}/signed-out?provider=entraId`
    ]
  }
]
