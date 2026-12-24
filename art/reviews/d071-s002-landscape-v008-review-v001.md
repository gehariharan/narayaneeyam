# D071 S002 v008 inspection

Reviewer: Claude (no-mistakes test-fix round, claude-opus-5-6), which also made the v008 pixels; this is not an independent review. Opened v008 individually at native resolution (1672 × 941), then compared enlarged crops against v002 and v007 around every area that differs from v002: Krishna's feet and all the cowherds' hands.

Candidate `artifacts/d071/s002/landscape/candidate-v008.png` SHA-256: `0341439f4970777638e0d664cc8e6ce616dbbf34eb0b3fd5d57ce42c12f0d07e`.
Base v007 SHA-256: `1dc0c3ed89c0831a0de549c1e540c7381766b3fe5dbc8491b3fa000f2035fe4a`.
Copy-back source and site-shown v002 SHA-256: `70a2eec1758134140b7feb50da4d987116d20760e14c705cf9ed89d6301380aa`.

Delivery: on 2026-12-24 v008 was copied to `/home/gehariharan/firstmate-nara/data/nara-fixes/out/d071/s002/candidate-v008.png`, a number not used there before. The copy's SHA-256 matches the one above. The recipe below also rebuilds it from the two files named above.

Before/after sheet: `/home/gehariharan/firstmate-nara/data/nara-fixes/sheets/d071-before-after.jpg`, SHA-256 `e9894eed85d2cc06209506fdba7f1c71d92cf60e6e78069695545ccb02e9dfda`. It shows 71-2 v002 and v008, 71-6 v005 and v006, and 71-9 v004 and v005.

v007 and all earlier versions are unchanged.

Tool: PIL pixel copy from v002 and three short drawn outline strokes. No image-model output was used for v008.

## What changed from v007

978 pixels differ in at least one RGB channel:

- x 764-817, y 466-483 (581 pixels): the two doubled leaf tops above the hands and the striped ghost under the cow's hoof are replaced with v002 pixels.
- x 460-489, y 496-508 (296 pixels): a doubled leaf edge above the left cowherd's lowered hand is replaced with v002 pixels.
- x 662-679, y 487-501 (63 pixels): a break in the outline under the middle cowherd's rear forearm, and a smudged join above it, are closed with drawn strokes.
- x 914-920, y 493-504 (38 pixels): a small step in the right cowherd's lowered wrist outline is smoothed with a drawn stroke.

The last three marks are also present in v007 and are not listed in its record. They were found during this inspection.

## Recipe (Pillow 10.2.0)

```python
from PIL import Image, ImageChops, ImageDraw
a = Image.open('original-v002.png').convert('RGB')
b = Image.open('candidate-v007.png').convert('RGB')
# inclusive runs: (y0, y1, x0, x1, alpha)
R=[(464,474,764,798,255),(475,475,764,796,255),(476,476,764,794,255),(477,477,764,791,255),(478,478,764,790,255),(479,479,764,789,255),(480,480,764,786,255),(481,482,767,785,255),(483,483,769,780,255),
   (464,469,801,817,255),(470,472,802,816,255),(473,473,804,814,192),(474,474,804,814,128),(475,475,804,814,64),
   (496,502,460,487,255),(503,503,461,484,255),(504,504,461,482,255),(505,505,461,479,255),(506,506,462,477,192),(507,507,462,476,128),(508,508,463,475,64),]
m=Image.new('L',a.size,0)
for y0,y1,x0,x1,A in R:
    for y in range(y0,y1+1):
        for x in range(x0,x1+1): m.putpixel((x,y),A)
c=b.copy()
for y in range(460,515):
    for x in range(450,930):
        A=m.getpixel((x,y))
        if A:
            p,q=a.getpixel((x,y)),b.getpixel((x,y))
            r=tuple((i*A+j*(255-A)+127)//255 for i,j in zip(p,q)); c.putpixel((x,y),r)
# leaf tail: plain leaf colour from v002, offset (-10,+1)
T=[(503,485,489),(504,483,488),(505,480,486)]
for y,x0,x1 in T:
    for x in range(x0,x1+1): c.putpixel((x,y),a.getpixel((x-10,y+1)))
# outline strokes, drawn at 16x and box-reduced
INK=(22,13,8)
S16=[(2.3,[(663.8,496.3),(667.5,497.2),(671,498.6),(673.5,500.4)]),
     (2.0,[(674.5,488.9),(676.5,488.0),(678.5,488.2)]),
     (2.2,[(915.6,494.5),(917.5,498),(918.8,501.5),(919,503.5)])]
for wd,P in S16:
    x0=int(min(p[0] for p in P))-4;y0=int(min(p[1] for p in P))-4;w=int(max(p[0] for p in P))+5-x0;h=int(max(p[1] for p in P))+5-y0
    L=Image.new('L',(w*16,h*16),0);D=ImageDraw.Draw(L);Q=[((x-x0)*16,(y-y0)*16) for x,y in P];r=wd*8
    D.line(Q,fill=255,width=round(wd*16))
    for x,y in Q: D.ellipse((x-r,y-r,x+r,y+r),fill=255)
    L=L.resize((w,h),Image.BOX)
    # darken only: never lighten an existing outline
    t=c.crop((x0,y0,x0+w,y0+h)); c.paste(ImageChops.darker(t,Image.composite(Image.new('RGB',(w,h),INK),t,L)),(x0,y0))
c.save('candidate-v008.png')
```

## Findings

This is inspection evidence, not art approval. v008 keeps the 16:9 shape and 1672 × 941 pixels. That source size is short of 600 dpi at A5 and was not upscaled.

In the enlarged crops, both leaf tops have single edges, the area under the hoof is clean, and the leaf above the left cowherd's lowered hand has one edge. The forearm and wrist outlines are continuous. No seam or stray speck was seen in the repaired areas.

Count: four people (Krishna and three cowherds), four heads, eight arms and eight hands. The repair does not touch any finger or toe. Krishna's feet show five toe forms each. The middle cowherd's forward hand shows a thumb and four finger forms, and the right cowherd's raised hand shows five digit forms. Other small cowherd hands and side-facing toes remain difficult to count. Each person has two legs and two feet. One horse has one head and four legs. Four cattle are visible, with some legs hidden. No tusks or serpents are visible.

The ear-like form and two horn-like tips behind one cow remain, as in v002. The scene is still Keśī rearing before Krishna while Gokula residents retreat, matching the stanza and plan. No lettering, signature, logo, watermark or border is visible.

Outcome: uncertain, for the small cowherd hand and toe counts and the inherited unclear shape behind one cow. The v007 leaf and hoof ghost finding is resolved in v008.

Status: interim. v008 still needs the independent check before it is final.
