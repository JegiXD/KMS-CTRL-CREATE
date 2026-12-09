import { ArrowUpRight } from 'lucide-react';
import { Link, useHref } from 'react-router-dom';
import { EditorialPhoto } from '../components/editorial/EditorialPhoto';
import LocationSection from '../components/editorial/LocationSection';

const dzemReport = 'https://www.dostop.si/v-prenovljeni-pisarni-so-glasbeniki-ujeli-ritem-na-dzem-sesn-u/';

export default function Pisarna() {
  const concertsHref = useHref('/dogodki#dogodek-pisarna');

  return (
    <>
      <section className="page-hero subpage-hero pisarna-hero editorial-spread" aria-labelledby="pisarna-title">
        <div>
          <p className="eyebrow">PISARNA</p>
          <h1 id="pisarna-title">PISARNA <em>KMŠ.</em></h1>
          <p className="lead">Kavarna in prostor za učenje, druženje ter manjše koncerte v središču Maribora.</p>
        </div>
        <EditorialPhoto image="pisarna" priority />
      </section>
      <section className="section white-section editorial-spread editorial-spread-reverse" aria-labelledby="pisarna-about">
        <div>
          <h2 id="pisarna-about">KAJ JE <em>PISARNA?</em></h2>
          <p className="lead">Pisarna je kavarna in prostor Kluba mariborskih študentov v središču Maribora. Čez dan lahko prideš na kavo, se dobiš s prijatelji ali poiščeš kotiček za učenje in delo.</p>
          <p>Ob dogodkih se prostor spremeni v manjši oder, ustvarjalno delavnico ali prostor za izmenjavo oblačil. Tu se srečuje tudi ekipa KMŠ in pripravlja klubske projekte.</p>
        </div>
        <EditorialPhoto image="standup" />
      </section>
      <section className="section editorial-spread pisarna-spread-events" aria-labelledby="pisarna-events">
        <div>
          <h2 id="pisarna-events">DOGAJANJE <em>V PISARNI.</em></h2>
          <p className="lead">Jeseni 2026 so aktivisti KMŠ preuredili Pisarno in jo opremili z ozvočenjem ter inštrumenti. Na prvem Džem sešnu 9. oktobra so obiskovalci lahko stopili na oder, zapeli ali zaigrali.</p>
          <div className="pisarna-links">
            <a className="pill" href={concertsHref}>Koncerti v Pisarni <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="text-link" href={dzemReport} target="_blank" rel="noopener noreferrer">Reportaža s prvega Džem sešna <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <EditorialPhoto image="pisarnaStage" />
      </section>
      <section className="section white-section" aria-labelledby="pisarna-membership">
        <h2 id="pisarna-membership">ČLANSTVO <em>V KMŠ.</em></h2>
        <p className="lead">Preveri pogoje za članstvo v Klubu mariborskih študentov in odpri uradno prijavnico.</p>
        <Link className="text-link" to="/clanstvo">Več o članstvu <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </section>
      <LocationSection />
    </>
  );
}
