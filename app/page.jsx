'use client'
import {useState,useRef,useEffect} from 'react'
import {ArrowUpRight,ArrowRight,MapPin,Wheat,Truck,Menu,X,Plus,Phone} from 'lucide-react'
import BlurText from '../bits/BlurText/BlurText'
import ScrollReveal from '../bits/ScrollReveal'
import CountUp from '../bits/CountUp/CountUp'
import AnimatedContent from '../bits/AnimatedContent/AnimatedContent'

const facebook='https://www.facebook.com/share/1EEcv3UU6G/'
const phone='tel:+26775628802'
const address='Unit 5A, Plot 20737, Block 3 Industrial, Gaborone'
const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address+', Botswana')
const products=['Sugar beans','Groundnuts','Cowpeas','Wheat','Jugo beans (ditloo)']
const nav=['Home','About Us','Products','Prices','Wholesale','Contact']
const questions=[
 ['How much can I order?', 'Tell us how many kilograms or tonnes you need. We’ll confirm the minimum quantity and available pack sizes for each product.'],
 ['Can I request several products together?', 'Yes. Enter a weight for each product in the quotation form and include any packing requirements in the notes.'],
 ['How do I check for special offers?', 'Call +267 75 628 802 or check our Facebook page for updates. Confirm the price for your quantity before ordering.'],
 ['Where can I collect my order?', 'Contact us before travelling to confirm collection at '+address+'.'],
 ['Can I arrange delivery?', 'Include your town and preferred date in the request so we can check delivery options and costs.']
]
function Logo(){return <a className="logo" href="#home"><img src="/logo.jpg" alt=""/><span>Agri Bucket<small>Enterprises</small></span></a>}
const photos = [
  ['/0.jpg', 'Hands holding harvested grain'],
  ['/7.jpg', 'Sacks of dried beans and grains'],
  ['/6.jpg', 'Golden wheat in a field']
]

function HeroPhotos() {
  const frame = useRef(null)
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let timer
    function sync() {
      clearInterval(timer)
      if (visible && !document.hidden && !motion.matches) {
        timer = setInterval(() => setSlide(i => (i + 1) % photos.length), 5500)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(frame.current)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      clearInterval(timer)
      observer.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return <div className="frame" ref={frame}>
    {photos.map(([src, alt], i) => (
      <img key={src} src={src} alt={alt} aria-hidden={slide !== i}
        fetchPriority={i === 0 ? 'high' : 'low'} />
    ))}
    <a href={maps} className="badge"><MapPin/><span>Gaborone<small>Block 3 Industrial</small></span></a>
  </div>
}

export default function Home(){
 const bar = useRef(null)
 useEffect(() => {
   const element = bar.current
   let last = Math.max(0, window.scrollY)
   function updateBar() {
     const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight))
     if (y > 0 && Math.abs(y - last) < 6) return
     element.classList.toggle('hidden-bar', y > 0 && y < last)
     element.classList.toggle('floating', y > 0)
     last = y
   }
   element.classList.toggle('floating', last > 0)
   window.addEventListener('scroll', updateBar, { passive: true })
   return () => window.removeEventListener('scroll', updateBar)
 }, [])
 const [menu,toggle]=useState(false),[mode,setMode]=useState(''),dialog=useRef(null)
 function open(type='Bulk quotation',product){
   setMode(type)
   const form=dialog.current.querySelector('form')
   form.elements[0].setCustomValidity("")
   if(product)form.elements.namedItem(product).value ||= 1
   dialog.current.showModal()
 }
 function submit(e){
   e.preventDefault()
   const data=new FormData(e.currentTarget)
   const items=products.filter(p=>+data.get(p)>0).map(p=>p+' — '+data.get(p)+' kg')
   if(!items.length){
     const field=e.currentTarget.elements[0]
     field.setCustomValidity('Enter a weight for at least one product.')
     field.reportValidity()
     return
   }
   const message=['Hello Agri Bucket, '+mode.toLowerCase()+' request from '+data.get('buyer'),...items,data.get('notes'),'Please confirm availability, pricing and any specials.'].join('\n')
   window.open('https://wa.me/26775628802?text='+encodeURIComponent(message),'_blank','noopener')
 }
 return <>
 <div ref={bar} className="app-bar">
 <header><Logo/><nav className={menu?'open':''}>{nav.map(n=><a key={n} onClick={()=>toggle(false)} href={'#'+n.toLowerCase().split(' ')[0]}>{n}</a>)}</nav><button className="pill" onClick={()=>open()}>Get a Quote <ArrowUpRight/></button><button className="mobile" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></header></div>
 <main><section id="home"><div className="shell">
 <div className="hero"><div className="copy">
 <h1>{['Quality Grains','& Pulses for','Botswana'].map(t=><BlurText key={t} text={t} delay={75} distance={14} stepDuration={.24} direction="bottom"/>)}</h1>
 <p>We supply beans, groundnuts and wheat to retailers and bulk buyers from our base in Gaborone, Botswana.</p>
 <a href="#products" className="pill">Explore Products <ArrowRight/></a>
 <div className="cards">
 <a href="#products"><Wheat/><strong><CountUp to={5} duration={1}/> Products</strong><span>Explore our core range</span><ArrowUpRight/></a>
 <a href="#wholesale"><Truck/><strong>Wholesale</strong><span>Plan your bulk order</span><ArrowUpRight/></a>
 </div></div>
 <HeroPhotos/>
</div></div></section>
 <section id="about" className="wrap">
 <ScrollReveal baseRotation={0} baseOpacity={.35} blurStrength={1} wordAnimationEnd="bottom 60%">Agri Bucket Enterprises brings grains and pulses from regional suppliers to the shelves of Botswana’s shops and the kitchens they serve.</ScrollReveal>
 <div className="story"><img loading="lazy" src="/1.jpg" alt="Harvesting grain in a field"/><div><h2>About us</h2><p>We’re an agricultural commodity wholesaler in Block 3 Industrial, Gaborone. We import and export grains, with supplies from Zambia and Tanzania.</p><p>Whether you’re stocking up on sugar beans or sourcing ditloo for your shop, we can help you check quantities and prices.</p><a className="pill dark" href="#contact">Contact Us <ArrowRight/></a></div></div></section>
 <section id="products" className="wrap"><h2>Our product catalogue</h2><div className="catalogue">{products.map((p,i)=><AnimatedContent key={p} distance={28} delay={i*.05}><button onClick={()=>open('Bulk quotation',p)}><b>{p}</b><img loading="lazy" src={'/'+[2,3,4,5,8][i]+'.jpg'} alt=""/>Get a quote <ArrowUpRight/></button></AnimatedContent>)}</div></section>
 <section id="prices"><div className="wrap story"><div><h2>Prices & special offers</h2><p>Prices depend on the product and quantity. Ask for today’s rate and any special offers on your order.</p><button className="pill dark" onClick={()=>open('Price and special offer')}>Check Prices <ArrowRight/></button></div><img loading="lazy" src="/7.jpg" alt="Open sacks of dried pulses"/></div></section>
 <section id="wholesale" className="wrap"><h2>Wholesale orders</h2><div className="steps">{['Choose your products','Request a quotation','Confirm your order','Arrange collection'].map((t,i)=><article key={t}><div><small>Step {i+1}</small><h3>{t}</h3><p>{['Enter the weight you need in kilograms for each item.','Add your business name and send the request on WhatsApp.','Review the available quantities and final price with our team.','Agree on a collection time or ask about delivery to your area.'][i]}</p></div><img loading="lazy" src={'/'+[2,5,3,7][i]+'.jpg'} alt=""/></article>)}</div><button className="pill dark" onClick={()=>open('Wholesale order')}>Start a Wholesale Order <ArrowRight/></button></section>
 <section className="wrap faq"><h2>Questions about buying in bulk</h2><div>{questions.map(([q,a],i)=><details name="faq" key={q} open={!i}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div></section>
 </main><footer id="contact"><div className="wrap"><Logo/><h2>Contact us</h2><a href={phone}><Phone/> +267 75 628 802</a><a href={maps}><MapPin/> {address}</a><a href={facebook}>Facebook <ArrowUpRight/></a><div aria-hidden="true">AGRI BUCKET</div><small>Agri Bucket Enterprises (Pty) Ltd</small></div></footer>
 <dialog ref={dialog} aria-labelledby="title"><button className="close" aria-label="Close" onClick={()=>dialog.current.close()}><X/></button><h2 id="title">{mode} request</h2><p>Enter at least one weight in kilograms.</p>
 <form onSubmit={submit}>{products.map(p=><label key={p}>{p}<input type="number" min="0.01" step=".01" name={p} placeholder="kg" onInput={e=>e.target.form.elements[0].setCustomValidity('')}/></label>)}
 <input name="buyer" required aria-label="Name or business" placeholder="Your name or business"/><textarea name="notes" aria-label="Additional details" placeholder="Packing, delivery or collection details"/>
 <button className="pill dark">Review in WhatsApp <ArrowUpRight/></button><a href={phone}>Or call +267 75 628 802</a></form></dialog></>
}
