import {inline,Section,Container,Faq,Points} from '../Layout'
import {Calculator} from './Calculator'
import {ContactForm} from './ContactForm'
import home from '../../content/home.json'
import privacy from '../../content/privacy.json'
import terms from '../../content/terms.json'
import cookies from '../../content/cookies.json'
import contact from '../../content/contact.json'
function Intro({page}:{page:Omit<typeof contact,'schema'>}){return <Container><h1>{page.h1}</h1><p>{page.heroText}</p></Container>}
function Sections({page}:{page:Omit<typeof contact,'schema'>}){return <article>{page.sections.map(s=><Section key={s.id} id={s.id} title={s.title}><p>{inline(s.body)}</p></Section>)}</article>}
export function Privacy(){return <><Intro page={privacy}/><Sections page={privacy}/><Container><a href="/contact/">Request a data correction or deletion</a></Container></>}
export function Terms(){return <><Intro page={terms}/><Sections page={terms}/><Container><a href="/">Return to the calculator</a></Container></>}
export function Cookies(){return <><Intro page={cookies}/><Sections page={cookies}/><Container><a href="/privacy/">Read the privacy policy</a></Container></>}
export function Contact(){return <><Intro page={contact}/><Container><ContactForm/></Container><Sections page={contact}/></>}
export function Home(){return <><Container><h1>{home.h1}</h1><p>{home.heroText}</p><Calculator/></Container>{home.sections.map(s=><Section key={s.id} id={s.id==='tool'?'settings':s.id} title={s.title}><p>{inline(s.body)}</p>{s.items&&<Points items={s.items}/>}{s.steps&&<Points ordered items={s.steps}/>}{s.id==='closing'&&<a href={home.ctas[0].href}>{home.ctas[0].label}</a>}</Section>)}<Section title="Frequently asked questions"><Faq items={home.faq}/></Section></>}
