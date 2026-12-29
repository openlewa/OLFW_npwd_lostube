import App from './src/App';
import { LostUbeIcon, NotificationIcon } from './icon';

export const path = '/npwd_lostube';
export default () => ({
  id: 'npwd_lostube',
  nameLocale: 'LostUbe',
  color: '#fff',
  backgroundColor: '#c62828',
  path,
  icon: LostUbeIcon,
  app: App,
  notificationIcon: NotificationIcon,
});
