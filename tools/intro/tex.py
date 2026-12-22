# textures drawn with cairo: chip faces (5 colours), chip edge, gold chip, cards 2..A of hearts, card back
import cairocffi as C, math
def surf(w,h): s=C.ImageSurface(C.FORMAT_ARGB32,w,h); return s,C.Context(s)
def heart(c,x,y,s,up=True):
    c.save(); c.translate(x,y); c.scale(s/100,s/100*(1 if up else -1)); c.translate(-50,-50)
    c.move_to(50,94); c.curve_to(38,82,5,60,5,33); c.curve_to(5,17,17,7,30,7); c.curve_to(39,7,46,12,50,20); c.curve_to(54,12,61,7,70,7); c.curve_to(83,7,95,17,95,33); c.curve_to(95,60,62,82,50,94); c.fill(); c.restore()
def spade(c,x,y,s):
    c.save(); c.translate(x,y); c.scale(s/100,s/100); c.translate(-50,-50)
    c.move_to(50,3); c.curve_to(41,18,8,38,8,62); c.curve_to(8,78,21,87,34,85); c.curve_to(41,84,45,80,48,75); c.curve_to(47,84,43,91,34,96); c.line_to(66,96); c.curve_to(57,91,53,84,52,75); c.curve_to(55,80,59,84,66,85); c.curve_to(79,87,92,78,92,62); c.curve_to(92,38,59,18,50,3); c.fill(); c.restore()
def text(c,t,x,y,size,font='DejaVu Serif',rot=0):
    c.save(); c.translate(x,y); c.rotate(rot); c.select_font_face(font,C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD); c.set_font_size(size); e=c.text_extents(t); c.move_to(-e[2]/2-e[0],-e[3]/2-e[1]); c.show_text(t); c.restore()
COL={'red':((.62,.03,.03),'5'),'blue':((.03,.10,.42),'10'),'green':((.02,.28,.11),'25'),'black':((.025,.025,.03),'100'),'orange':((.72,.23,.02),'50')}
CREAM=(.70,.65,.54)
for n,(col,den) in COL.items():
    S=768; s,c=surf(S,S+64); c.set_source_rgb(*col); c.paint(); c.save(); c.translate(S/2,S/2); R=S/2
    c.set_source_rgb(*CREAM)
    for i in range(6):
        a=i*math.pi/3; c.new_path(); c.arc(0,0,R*1.02,a-.2,a+.2); c.arc_negative(0,0,R*.76,a+.2,a-.2); c.close_path(); c.fill()
        c.save(); c.set_source_rgb(*col); c.set_line_width(R*.03); c.new_path(); c.arc(0,0,R*.89,a-.14,a+.14); c.stroke(); c.restore()
        c.save(); c.rotate(a+math.pi/6); c.set_source_rgb(*CREAM); (heart if i%2 else spade)(c,0,-R*.875,R*.15); c.restore()
    c.set_source_rgb(*CREAM); c.new_path(); c.arc(0,0,R*.68,0,7); c.fill()
    c.set_source_rgb(*col); c.set_line_width(R*.025); c.new_path(); c.arc(0,0,R*.62,0,7); c.stroke(); c.set_line_width(R*.05); c.set_dash([R*.07,R*.055]); c.new_path(); c.arc(0,0,R*.555,0,7); c.stroke(); c.set_dash([])
    text(c,den,0,-R*.02,R*(.62 if len(den)<3 else .5)); c.restore()
    for i in range(6):   # edge strip: x = angle
        x=(i/6)*S; w=S*.4/(2*math.pi); c.set_source_rgb(*CREAM)
        for dx in (0,S): c.rectangle(x-w/2+dx,S,w,64); c.fill()
    s.write_to_png(f'chip_{n}.png')
# gold chip face: mask (white = gold, black = enamel) used for metalness + colour
S=2048; s,c=surf(S,S); c.set_source_rgb(0,0,0); c.paint(); c.translate(S/2,S/2); R=S/2; g=lambda v:c.set_source_rgb(v,v,v)
g(1); c.arc(0,0,R,0,7); c.fill(); g(0)
for i in range(8):
    a=i*math.pi/4+math.pi/8; c.new_path(); c.arc(0,0,R*.965,a-.19,a+.19); c.arc_negative(0,0,R*.80,a+.19,a-.19); c.close_path(); c.fill()
g(1)
for i in range(8): c.save(); c.rotate(i*math.pi/4+math.pi/8); (spade if i%2 else heart)(c,0,-R*.882,R*.12); c.restore()
g(0); c.set_line_width(R*.012); c.new_path(); c.arc(0,0,R*.775,0,7); c.stroke()
for i in range(72): c.save(); c.rotate(i*math.pi/36); c.new_path(); c.move_to(-R*.012,-R*.755); c.line_to(R*.012,-R*.755); c.line_to(R*.006,-R*.66); c.line_to(-R*.006,-R*.66); c.close_path(); c.fill(); c.restore()
c.new_path(); c.arc(0,0,R*.635,0,7); c.fill(); g(1); c.set_line_width(R*.012); c.new_path(); c.arc(0,0,R*.60,0,7); c.stroke()
s.write_to_png('gold_mask.png')
W,H=600,840
for r in ['2','3','4','5','6','7','8','9','10','J','Q','K','A']:
    s,c=surf(W,H); c.set_source_rgb(.69,.675,.64); c.paint(); red=(.55,.008,.008)
    for k in range(2):
        c.save()
        if k: c.translate(W,H); c.rotate(math.pi)
        c.set_source_rgb(*red); fs=250; x=112
        c.save(); c.translate(x,125); 
        if r=='10': c.scale(.66,1)
        text(c,r,0,0,fs); c.restore(); heart(c,x,318,165); c.restore()
    c.set_source_rgb(.18,.24,.55); c.set_line_width(5); c.rectangle(222,70,W-444,H-140); c.stroke()
    c.set_source_rgb(*red); heart(c,W/2,H/2,130); s.write_to_png(f'card_{r}.png')
