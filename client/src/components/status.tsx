import warning from '../assets/warning.svg';
import success from '../assets/success.svg';
import { Hourglass } from 'react95';

export type Status = 'loading' | 'success' | 'error';

export const statusStyle = {
  success: { title: "Success",  closeable: true,    icon: <img src={success} alt='success icon'/>},
  error:   { title: "Error",    closeable: true,    icon: <img src={warning} alt='warning icon'/>},
  loading: { title: "Loading",  closeable: false,   icon: <Hourglass/>},
}
