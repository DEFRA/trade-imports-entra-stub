import { config } from '../../config/config.js'

const BTMS_ADMIN_GROUP_ID = config.get('clients.btms.groups.btmsAdminGroupId')
const BTMS_PRIVATE_BETA_GROUP_ID = config.get('clients.btms.groups.btmsPrivateBetaGroupId')
const BTMS_USER_GROUP_ID = config.get('clients.btms.groups.btmsUserGroupId')

export const users = [
  {
    username: 'admin@btms.test',
    password: 'pass',
    name: 'BTMS Admin User',
    groups: [BTMS_USER_GROUP_ID, BTMS_ADMIN_GROUP_ID]
  },
  {
    username: 'private-beta@btms.test',
    password: 'pass',
    name: 'BTMS Private Beta User',
    groups: [BTMS_USER_GROUP_ID, BTMS_PRIVATE_BETA_GROUP_ID]
  },
  {
    username: 'test@btms.test',
    password: 'pass',
    name: 'BTMS Regular User',
    groups: [BTMS_USER_GROUP_ID]
  },
  {
    username: 'test-no-permissions@btms.test',
    password: 'pass',
    name: 'User with no access rights',
    groups: []
  }
]
