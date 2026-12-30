import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's settings.html; edit freely */
export const metadata = pageMetadata('settings');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container"><h1>Settings and privacy</h1><p className="lead">Your account, what you hear about, who can find and contact you, and your data. Private by default: every sharing option starts off.</p></div>
      </section>
      <section className="container layout page-end" id="sv">
        <aside className="aside" aria-label="Settings sections"><nav className="filter-list"><a href="#account">Account</a><a href="#notifications">Notifications</a><a href="#privacy">Privacy and consent</a><a href="#blocked">Blocked members</a><a href="#data">Your data</a></nav></aside>
        <div className="stack-xl" id="sets" />
      </section>
      <PageSeo name="settings" />
      <PageScript name="settings" />
    </>
  );
}
