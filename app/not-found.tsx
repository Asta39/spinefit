import { Btn } from "@/components/Btn";

export default function NotFound() {
  return (
    <section className="wrap closing">
      <h1 className="h-1">We can&rsquo;t find that page.</h1>
      <p className="lead">It may have moved. The home page has everything.</p>
      <div className="actions center"><Btn href="/">Go to the home page</Btn></div>
    </section>
  );
}
