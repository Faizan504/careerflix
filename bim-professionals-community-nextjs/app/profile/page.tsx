import { pageMetadata } from '@/lib/seo';
import { PageScript } from '@/components/PageScript';
import { PageSeo } from '@/components/seo/PageSeo';

/* generated from the static site's profile.html; edit freely */
export const metadata = pageMetadata('profile');

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="container page-head__grid">
          <div className="page-head__text">
            <h1>Your BIM profile</h1>
            <p className="lead">One profile powers your public page, your resume, job matching and applications. Each section has its own visibility switch. Contact details, your resume and salary expectations start private.</p>
          </div>
          <div className="card meter" id="pc-card" />
        </div>
      </section>
      <section className="container page-end" id="pv" />
      <PageSeo name="profile" />
      <PageScript name="profile" />
    </>
  );
}
