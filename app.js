'use strict';
// Ejemplos literarios: las postulaciones y territorios son enteramente ficticios.
const characters = [
  {name:'Don Quijote',work:'Don Quijote de la Mancha',author:'Miguel de Cervantes',office:'Gubernatura',place:'La Mancha',url:'https://www.gutenberg.org/ebooks/2000'},
  {name:'Sancho Panza',work:'Don Quijote de la Mancha',author:'Miguel de Cervantes',office:'Alcaldía',place:'La Mancha',url:'https://www.gutenberg.org/ebooks/2000'},
  {name:'Alicia',work:'Las aventuras de Alicia en el país de las maravillas',author:'Lewis Carroll',office:'Diputación',place:'País de las Maravillas',url:'https://www.gutenberg.org/ebooks/11'},
  {name:'Sombrerero',work:'Las aventuras de Alicia en el país de las maravillas',author:'Lewis Carroll',office:'Alcaldía',place:'País de las Maravillas',url:'https://www.gutenberg.org/ebooks/11'},
  {name:'Dorothy Gale',work:'El maravilloso mago de Oz',author:'L. Frank Baum',office:'Gubernatura',place:'Oz',url:'https://www.gutenberg.org/ebooks/55'},
  {name:'Espantapájaros',work:'El maravilloso mago de Oz',author:'L. Frank Baum',office:'Diputación',place:'Oz',url:'https://www.gutenberg.org/ebooks/55'},
  {name:'Mago de Oz',work:'El maravilloso mago de Oz',author:'L. Frank Baum',office:'Alcaldía',place:'Oz',url:'https://www.gutenberg.org/ebooks/55'},
  {name:'Sherlock Holmes',work:'Las aventuras de Sherlock Holmes',author:'Arthur Conan Doyle',office:'Diputación',place:'Londres literario',url:'https://www.gutenberg.org/ebooks/1661'},
  {name:'Dr. Watson',work:'Las aventuras de Sherlock Holmes',author:'Arthur Conan Doyle',office:'Alcaldía',place:'Londres literario',url:'https://www.gutenberg.org/ebooks/1661'},
  {name:'Elizabeth Bennet',work:'Orgullo y prejuicio',author:'Jane Austen',office:'Gubernatura',place:'Longbourn',url:'https://www.gutenberg.org/ebooks/1342'},
  {name:'Fitzwilliam Darcy',work:'Orgullo y prejuicio',author:'Jane Austen',office:'Diputación',place:'Longbourn',url:'https://www.gutenberg.org/ebooks/1342'},
  {name:'Capitán Nemo',work:'Veinte mil leguas de viaje submarino',author:'Julio Verne',office:'Alcaldía',place:'Nautilus',url:'https://www.gutenberg.org/ebooks/164'}
];
const $ = id => document.getElementById(id);
const search=$('search'),office=$('office'),place=$('place'),cards=$('cards');
const collator=new Intl.Collator('es',{sensitivity:'base'});
const normalized=s=>s.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
for(const [select,values] of [[office,new Set(characters.map(x=>x.office))],[place,new Set(characters.map(x=>x.place))]]) for(const value of [...values].sort(collator.compare)) select.add(new Option(value,value));
function render(){
  const q=normalized(search.value.trim());
  const visible=characters.filter(x=>(!q||normalized(`${x.name} ${x.work} ${x.author}`).includes(q))&&(!office.value||x.office===office.value)&&(!place.value||x.place===place.value));
  const counts=new Map([...new Set(characters.map(x=>x.office))].sort(collator.compare).map(k=>[k,visible.filter(x=>x.office===k).length]));
  const max=Math.max(1,...counts.values());
  $('chart').replaceChildren(...[...counts].map(([label,n])=>{
    const row=document.createElement('div');row.className='bar-row';
    const title=document.createElement('span');title.textContent=label;
    const track=document.createElement('div');track.className='track';
    const fill=document.createElement('div');fill.className='fill';fill.style.width=`${100*n/max}%`;track.append(fill);
    const value=document.createElement('strong');value.textContent=String(n);row.append(title,track,value);return row;
  }));
  $('chart').setAttribute('aria-label',[...counts].map(([k,v])=>`${k}: ${v}`).join('; '));
  cards.replaceChildren(...visible.map(x=>{
    const card=document.createElement('article');card.className='card';
    const badge=document.createElement('span');badge.className='badge';badge.textContent=x.office+' · '+x.place;
    const h=document.createElement('h3');h.textContent=x.name;
    const p=document.createElement('p');p.textContent=`${x.work} · ${x.author}`;
    const a=document.createElement('a');a.href=x.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Ver obra de origen ↗';
    const note=document.createElement('small');note.textContent='Postulación ficticia · Sin evaluación';
    card.append(badge,h,p,note,a);return card;
  }));
  $('total').textContent=String(visible.length);
  $('contests').textContent=String(new Set(visible.map(x=>`${x.office}|${x.place}`)).size);
  $('works').textContent=String(new Set(visible.map(x=>x.work)).size);
  $('count').textContent=`${visible.length} de ${characters.length} personajes`;
  $('empty').hidden=visible.length>0;
}
search.addEventListener('input',render);office.addEventListener('change',render);place.addEventListener('change',render);
$('clear').addEventListener('click',()=>{search.value='';office.value='';place.value='';render();search.focus()});render();
