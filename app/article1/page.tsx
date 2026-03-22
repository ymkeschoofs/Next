import Image from "next/image";
import { Button } from "@/components/ui/button"
import { FaPlus,  FaMinus} from "react-icons/fa"

export default function Article1() {
  return (
   <div className="grid grid-cols-2 gap-22">
      <div className="p-8">
        <h1 className="text-5xl font-semibold mb-14 uppercase">Artikel 1</h1>
        
        <div className="ml-8 mb-14">
          <h2 className="text-xl font-semibold mb-4 uppercase flex items-center gap-2"> <FaPlus size={14}/> Sterke punten</h2>
          <ul className="ml-8 space-y-4">
            <li><a className="font-semibold">1.	Duidelijke eerste indruk:</a> De gebruiker ziet meteen de titel, visual, korte inleiding, auteur en datum. Alles staat bovenaan, zonder te hoeven scrollen is het direct begrijp baar waar het artikel overgaat.</li>
            <li><a className="font-semibold">2.	Logische plaatsing van functies:</a> De knoppen naar de luisterversie of om te delen staan bovenaan de pagina, hierdoor hoeft de gebruiker niet door het artikel te scrollen als dat niet hun intentie is.</li>
            <li><a className="font-semibold">3.	Fout melden knop:</a> Onderaan de pagina staat een knop om een fout in het artikel te kunnen melden, wat logisch is. Pas na het lezen kan iemand een fout opmerken, en hierdoor krijgt de gebruiker ook een reminder als ze vergeten zijn dat ze een fout hadden gespot.</li>
            <li><a className="font-semibold">4.	Opvallende titel:</a> De titel is groot en duidelijk vormgegeven, waardoor hij de aandacht trekt en het artikel duidelijk maakt.</li>
            <li><a className="font-semibold">5.	Leesbaarheid:</a> De regelafstand tussen de lijnen is ruim genoeg. De regels staan niet dicht op elkaar, dit maakt de gebruikers leessnelheid vlotter.</li>
          </ul>
        </div>

        <div className="ml-8 mb-14">
          <h2 className="text-xl font-semibold mb-4 uppercase flex items-center gap-2"> <FaMinus size={14}/> Verbeter punten</h2>
          <ul className="ml-8 space-y-4">
            <li><a className="font-semibold">1.	Onopvallende navigatiebalk: </a> De navigatiebalk is heel simpel gemaakt, maar daardoor valt hij bijna niet op. Het hamburger­menu is klein en dun, waardoor je blik sneller naar de dikke zwarte profielfoto gaat. Dat trekt de aandacht weg van wat eigenlijk belangrijker is.</li>
            <div className="space-y-1">
              <li><a className="font-semibold">2.	Slechte consistentie: </a> De knoppen op de pagina hebben een duidelijke zwarte omranding, maar het hamburger­menu dan weer niet. Dat kan verwarrend zijn.</li>
              <li>Onderaan staat een “Lees ook” gedeelte, maar dit lijkt helemaal niet op een knop door het gebrek aan vormgeving zoals de rest.</li>
              <li>Ook wordt er soms een schreefloos lettertype gebruikt en soms een schreef lettertype, wat kan werken. Maar sommige titels zijn schreefloos, andere niet dit oogt rommelig.</li>
              <li>En de zij-padding is ook niet consistent: de hoofdinfo heeft meer ruimte dan de broodtekst. Het voelt logischer aan als alle tekst dezelfde maximale padding krijgt en de hoofdtitel dat bepaalt in plaats van de broodtekst.</li>
            </div>
            <li><a className="font-semibold">3.	Schreef broodtekst:</a> De broodtekst gebruikt een schreeflettertype, en dat leest lastig voor veel mensen, zeker op een scherm. Voor dit soort medium is een schreefloos lettertype beter en rustiger voor de ogen.</li>
            <li><a className="font-semibold">4.	Afbeelding verdwenen:</a> Een afbeelding in het artikel is bijna niet zichtbaar. Je ziet eigenlijk maar een dunne lijn. Daardoor mist de gebruiker een belangrijk visueel element.</li>
            <li><a className="font-semibold">5.	Tekstindeling:</a> Het artikel gebruikt geen tussentitels. Bij een kort artikel kan dat oké zijn, maar dit artikel is toch wat langer. Door tussentitels toe te voegen kan de gebruiker zich beter oriënteren en sneller begrijpen waar elk stuk over gaat.</li>
          </ul>
        </div>

      </div>

      <Image src="/article.png" alt="Article 1" width={600} height={600} className="border justify-self-center"/>
   </div>
  );
}
