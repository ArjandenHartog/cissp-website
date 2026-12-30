import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacyverklaring | cissp.arjandenhartog.com",
  description: "Welke gegevens cissp.arjandenhartog.com verwerkt en waarvoor, en hoe je ze kunt laten inzien of verwijderen.",
};

export default function Privacy() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16 leading-relaxed">
      <Link className="underline underline-offset-4" href="/">← Terug</Link>
      <h1 className="mt-8 text-3xl font-bold">Privacyverklaring</h1>
      <p className="mt-4">cissp.arjandenhartog.com wordt beheerd door Arjan den Hartog. Vragen over je gegevens? Gebruik <a className="underline" href="https://arjandenhartog.com/#contact">de contactgegevens op arjandenhartog.com</a>.</p>
      <h2 className="mt-8 text-lg font-semibold">Statistieken zonder cookies</h2>
      <p className="mt-3">De site meet bezoek met Infaris Insights. Je browser stuurt de bezochte pagina, de verwijzende pagina en laadtijden naar api.infaris.com. Voor deze statistieken komt er niets op je apparaat. Unieke bezoeken worden geteld met een dagelijks wisselende, versleutelde code die niet bij je IP-adres wordt bewaard. De verwerking gebeurt in de EU. Met Do Not Track of Global Privacy Control wordt er niets gemeten.</p>
      <h2 className="mt-8 text-lg font-semibold">Voorkeuren en voortgang</h2>
      <p className="mt-3">Je thema, taal, favorieten en leervoortgang staan in de lokale opslag van je eigen browser.</p>
      <h2 className="mt-8 text-lg font-semibold">Je rechten</h2>
      <p className="mt-3">Je kunt vragen om inzage, correctie of verwijdering van je gegevens. Ook kun je een klacht indienen bij de <a className="underline" href="https://autoriteitpersoonsgegevens.nl">Autoriteit Persoonsgegevens</a>.</p>
    </main>
  );
}
