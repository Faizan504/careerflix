import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-grain grid min-h-[80vh] place-items-center px-5 pt-28 text-center">
      <div>
        <p className="display text-[8rem] leading-none text-brand sm:text-[12rem]">404</p>
        <h1 className="display mt-4 text-4xl text-ink">This page didn’t make the shortlist.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The page you’re looking for has moved or never existed.</p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/" play>
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact/" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
