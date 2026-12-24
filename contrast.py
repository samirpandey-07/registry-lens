import re

def luminance(rgb):
    parts=[int(c)/255 for c in re.findall(r'\d+',rgb)]
    linear=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in parts]
    return sum(a*b for a,b in zip(linear,[.2126,.7152,.0722]))

def check_colors(page):
    for selector in ['textarea','button:first-child','label','small','#status','strong','.bad','aside','code','header span','p','th','td']:
        colors=page.locator(selector).first.evaluate("""el=>{
          let style=getComputedStyle(el), parent=el
          while(getComputedStyle(parent).backgroundColor==='rgba(0, 0, 0, 0)') parent=parent.parentElement
          return [style.color,getComputedStyle(parent).backgroundColor,style.borderTopColor]
        }""")
        text,bg,border=map(luminance,colors)
        def ratio(x):
            return (max(x,bg)+.05)/(min(x,bg)+.05)
        assert ratio(text)>=4.5,(selector,ratio(text))
        if selector=='textarea':
            print('border contrast',round(ratio(border),2))
            assert ratio(border)>=3
