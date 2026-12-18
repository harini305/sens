import Link from 'next/link';
import TextPage from '../components/TextPage';

export default function NotFound() {
  return (
    <TextPage title="This page has checked out">
      <p>The page you were looking for isn’t here. The rooms, the spa and the ballroom are all on the home page.</p>
      <p><Link className="btn" href="/" prefetch={false}>Back to SenS</Link></p>
    </TextPage>
  );
}
