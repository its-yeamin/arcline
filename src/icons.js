const paths={
assist:'M3 19 18 4l3 3L6 22zM15 7l2 2M11 11l2 2M7 15l2 2M4 3v6M1 6h6',
mirror:'M12 2v20M9 5 2 17h7zM15 5l7 12h-7z',
layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
grip:'M6 9h12M6 15h12',
send:'M3 12h16M13 6l6 6-6 6M22 5v14',
brush:'M9 14 18 3q2-2 3 1L11 16M10 15C3 11 7 20 2 20q10 3 9-4z',
sample:'M14 5l5 5m-6-4 5 5-9 9H4v-5zM15 7l4-4a2 2 0 0 1 3 3l-4 4',
select:'M4 3l16 8-7 2 5 7-3 2-5-7-4 5z',
copy:'M9 9h12v12H9zM15 6V3H3v12h3',
trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
move:'M3 12h18M12 3v18M6 9l-3 3 3 3M18 9l3 3-3 3M9 6l3-3 3 3M9 18l3 3 3-3',
rotate:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
scale:'M4 14v6h6m-6 0L20 4m-6 0h6v6',
frame:'M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
folder:'M2 7V5h7l3 3h10v12H2zM2 10h20',
library:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
recent:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
import:'M12 16V3m-5 5 5-5 5 5M3 14v6h18v-6',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
pen:'M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM14 6l4 4M5 15l4 4',
down:'M7 10l5 5 5-5',
guide:'M3 18c7 0 3-12 10-12h8c-7 0-3 12-10 12zM3 18V6h10M21 6v12H11',
erase:'M9 20l-6-6L15 2l7 7-11 11H9zm-1-11 7 7M10 20h11',
undo:'M9 5l-6 6 6 6M3 11h11q6 0 6 7',
redo:'M15 5l6 6-6 6m6-6H10q-6 0-6 7',
plus:'M12 5v14M5 12h14',force:'M12 2 4 14l4 7h8l4-7zM12 2v10m0 0a2 2 0 1 1-.01 0',
home:'M3 10l9-8 9 8v10h-6v-6H9v6H3z',
grid:'M6 4h12l4 16H2zM10 4 9 20m5-16 1 16M5 9h14M4 14h16',
cube:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10',
finger:'M8 13V5a1.7 1.7 0 0 1 3.4 0v7-3a1.7 1.7 0 0 1 3.4 0v3-2a1.7 1.7 0 0 1 3.4 0v3-1a1.6 1.6 0 0 1 3.2 0v4l-3 6H10L3 14q-1-3 2-2l3 3z',
plane:'M2 12l10-6 10 6-10 6zM12 6v12M7 9l10 6M7 15l10-6',
x:'M6 6l12 12M6 18 18 6'}
for(const el of document.querySelectorAll('[data-i]'))icon(el)
export function icon(el){
 el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[el.dataset.i]+'"/></svg>')
 if(el.title)el.setAttribute('aria-label',el.title)
}
