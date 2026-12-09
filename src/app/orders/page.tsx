import {redirect} from 'next/navigation';

export default function OrdersShortcutPage() {
  redirect('/account#orders');
}
