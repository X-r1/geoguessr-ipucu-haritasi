// Ülkeler: kod | ad | harita kimliği (ISO sayısal ya da ad) | kıta | L = soldan trafik | boylam,enlem (haritada alanı olmayanlar)
window.COUNTRIES = `
AL|Arnavutluk|008|Avrupa
AD|Andorra|020|Avrupa
AT|Avusturya|040|Avrupa
AX|Åland|248|Avrupa
BE|Belçika|056|Avrupa
BA|Bosna-Hersek|070|Avrupa
BG|Bulgaristan|100|Avrupa
HR|Hırvatistan|191|Avrupa
CY|Kıbrıs|196|Avrupa|L
CZ|Çekya|203|Avrupa
DK|Danimarka|208|Avrupa
EE|Estonya|233|Avrupa
FO|Faroe Adaları|234|Avrupa
FI|Finlandiya|246|Avrupa
FR|Fransa|250|Avrupa
DE|Almanya|276|Avrupa
GI|Cebelitarık||Avrupa||-5.35,36.14
GR|Yunanistan|300|Avrupa
HU|Macaristan|348|Avrupa
IS|İzlanda|352|Avrupa
IE|İrlanda|372|Avrupa|L
IM|Man Adası|833|Avrupa|L
IT|İtalya|380|Avrupa
JE|Jersey|832|Avrupa|L
XK|Kosova|Kosovo|Avrupa
LV|Letonya|428|Avrupa
LI|Lihtenştayn|438|Avrupa
LT|Litvanya|440|Avrupa
LU|Lüksemburg|442|Avrupa
MT|Malta|470|Avrupa|L
MC|Monako|492|Avrupa
ME|Karadağ|499|Avrupa
NL|Hollanda|528|Avrupa
MK|Kuzey Makedonya|807|Avrupa
NO|Norveç|578|Avrupa
PL|Polonya|616|Avrupa
PT|Portekiz|620|Avrupa
RO|Romanya|642|Avrupa
RU|Rusya|643|Avrupa
SM|San Marino|674|Avrupa
RS|Sırbistan|688|Avrupa
SK|Slovakya|703|Avrupa
SI|Slovenya|705|Avrupa
ES|İspanya|724|Avrupa
SE|İsveç|752|Avrupa
CH|İsviçre|756|Avrupa
TR|Türkiye|792|Avrupa ve Asya
UA|Ukrayna|804|Avrupa
GB|Birleşik Krallık|826|Avrupa|L
BD|Bangladeş|050|Asya|L
BT|Bhutan|064|Asya|L
KH|Kamboçya|116|Asya
CX|Christmas Adası||Asya|L|105.65,-10.49
GE|Gürcistan|268|Asya
HK|Hong Kong|344|Asya|L
IN|Hindistan|356|Asya|L
ID|Endonezya|360|Asya|L
IL|İsrail|376|Asya
JP|Japonya|392|Asya|L
JO|Ürdün|400|Asya
KZ|Kazakistan|398|Asya
KG|Kırgızistan|417|Asya
LA|Laos|418|Asya
LB|Lübnan|422|Asya
MO|Makao|446|Asya|L
MY|Malezya|458|Asya|L
MN|Moğolistan|496|Asya
NP|Nepal|524|Asya|L
OM|Umman|512|Asya
PS|Filistin|275|Asya
PH|Filipinler|608|Asya
QA|Katar|634|Asya
SG|Singapur|702|Asya|L
KR|Güney Kore|410|Asya
LK|Sri Lanka|144|Asya|L
TW|Tayvan|158|Asya
TH|Tayland|764|Asya|L
AE|Birleşik Arap Emirlikleri|784|Asya
VN|Vietnam|704|Asya
BW|Botsvana|072|Afrika|L
SZ|Esvatini|748|Afrika|L
GH|Gana|288|Afrika
KE|Kenya|404|Afrika|L
LS|Lesotho|426|Afrika|L
MG|Madagaskar|450|Afrika
NA|Namibya|516|Afrika|L
NG|Nijerya|566|Afrika
RE|Réunion||Afrika||55.53,-21.12
RW|Ruanda|646|Afrika
ST|São Tomé ve Príncipe|678|Afrika
SN|Senegal|686|Afrika
ZA|Güney Afrika|710|Afrika|L
TN|Tunus|788|Afrika
UG|Uganda|800|Afrika|L
AR|Arjantin|032|Amerika
BM|Bermuda|060|Amerika|L
BO|Bolivya|068|Amerika
BR|Brezilya|076|Amerika
CA|Kanada|124|Amerika
CL|Şili|152|Amerika
CO|Kolombiya|170|Amerika
CR|Kosta Rika|188|Amerika
CW|Curaçao|531|Amerika
DO|Dominik Cumhuriyeti|214|Amerika
EC|Ekvador|218|Amerika
GL|Grönland|304|Amerika
GT|Guatemala|320|Amerika
MX|Meksika|484|Amerika
PA|Panama|591|Amerika
PY|Paraguay|600|Amerika
PE|Peru|604|Amerika
PR|Porto Riko|630|Amerika
US|ABD|840|Amerika
UY|Uruguay|858|Amerika
VI|ABD Virjin Adaları|850|Amerika|L
AS|Amerikan Samoası|016|Okyanusya
AU|Avustralya|036|Okyanusya|L
GU|Guam|316|Okyanusya
NZ|Yeni Zelanda|554|Okyanusya|L
MP|Kuzey Mariana Adaları|580|Okyanusya`.trim().split('\n').map(r => {
  const [code, name, map, cont, side, at] = r.split('|');
  return { code, name, map, cont, left: side === 'L', at: at && at.split(',').map(Number) };
});

// İpuçları: [kimlik, etiket, çizim, sık görülen ülkeler, ara sıra görülen ülkeler]
// "*" bütün ülkeler, "-XX" hariç demektir. Çizim alanlarını art.js okur.
const bySide = left => window.COUNTRIES.filter(c => c.left === left).map(c => c.code).join(' ');

window.GROUPS = [
{ id: 'yon', tab: 'Trafik yönü', name: 'Trafik yönü', art: 'side', opts: [
  ['sag', 'Sağdan akıyor', { s: 1 }, bySide(false)],
  ['sol', 'Soldan akıyor', { s: 0 }, bySide(true)]] },

{ id: 'orta', tab: 'Yol çizgisi', name: 'Orta çizgi', art: 'road', opts: [
  ['beyaz', 'Beyaz', { c: 'w', e: 'w' }, '* -KE -RW -KR -TW -TH -KH -NO -CA -DO -GT -MX -PR -US -VI -AS -GU -MP -BO -BR -CO -EC -PE -PA -PY -CR -QA -BM', 'BO BR PE MX BM'],
  ['sari', 'Sarı', { c: 'y', e: 'w' }, 'KE RW KR TW TH KH NO CA DO GT MX PR US VI AS GU MP BO BR CO EC PE PA PY CR QA BM AR NZ UY JP PH VN FI', 'AL UG ID RU TR CL IN ZA AE DE RO MK AU'],
  ['ciftsari', 'Çift sarı', { c: 'yy', e: 'w' }, 'US CA AR VI', 'MX BR PR PA'],
  ['uclu', 'Üçlü beyaz', { c: 'www', e: 'y' }, 'ZA SZ LS BW'],
  ['yesil', 'Çift beyaz, arası yeşil', { c: 'wgw', e: 'd' }, 'NL'],
  ['ysb', 'Beyaz, iki yanı sarı', { c: 'ywy', e: 'w' }, 'UY', 'AR']] },

{ id: 'kenar', tab: 'Yol çizgisi', name: 'Kenar çizgisi', art: 'road', opts: [
  ['beyaz', 'Düz beyaz', { c: 'w', e: 'w' }, '* -BW -SZ -LS -ZA -NA -IL -PS -JO -AE -OM -SG -HK -IE -JE -BE -GH -VN -UG -BT -GL -MG -RE', 'BE GH VN UG MG SG HK AE'],
  ['kesik', 'Kesik beyaz', { c: 'w', e: 'd' }, 'DK SE NO NL FR TN RE SN AX', 'FI LT MX GH LU'],
  ['sari', 'Düz sarı', { c: 'w', e: 'y' }, 'BW SZ LS ZA NA IL PS JO AE OM SG HK JE', 'IE NG IN LK RU GI IM LT ME PT ES GB MX AU NZ CL NP CO MO TR RO KZ KR'],
  ['sarikesik', 'Kesik sarı', { c: 'w', e: 'yd' }, 'IE', 'GI'],
  ['yok', 'Kenar çizgisi yok', { c: 'w', e: '' }, 'BE GH VN UG BT GL MG', 'GB IE IM NL BD LA RO PH KH KE']] },

{ id: 'plaka', tab: 'Plaka', name: 'Plaka', art: 'plate', opts: [
  ['beyaz', 'Düz beyaz', { b: 'w' }, 'AU NZ AX BW IS HR SM MC CH AD KZ KG MN RU KR TW TH VN PH JP ID IN BD KH PS JO QA AE SZ GH LS NG ZA UY PY BO CL EC PE GT CR PA BM GL AR', 'NL GE DK FI SN SG RE LB'],
  ['mavi', 'Beyaz, solda mavi şerit', { b: 'w', l: 'b' }, 'AT BE BA BG CY CZ DK EE FO FI DE GR HU IE XK LV LT MT ME MK NO PL PT RO RS SK SI ES SE TR UA GE LB', 'HR AX FR MC'],
  ['ciftmavi', 'İki yanda mavi şerit', { b: 'w', l: 'b', r: 'b' }, 'IT AL FR RE'],
  ['sagsari', 'Solda mavi, sağda sarı', { b: 'w', l: 'b', r: 'y' }, 'PT'],
  ['sarisari', 'Ön ve arka sarı', { b: 'y' }, 'NL LU IL CO NA OM LA', 'PS AU CW LK CX'],
  ['beyazsari', 'Ön beyaz, arka sarı', { b: 'w', two: 'y' }, 'GB JE IM GI HK KE UG RW BW LK', 'SG CY FR'],
  ['sarikucuk', 'Sarı, yalnız bazı araçlarda', { b: 'y', s: 1 }, 'JP', 'IN TH PH GH ZA HU DK SE LV KR ID RU'],
  ['siyah', 'Siyah', { b: 'k' }, 'MY MO SG LI AR ST TN MG', 'ID BD'],
  ['kirmizi', 'Kırmızı', { b: 'r' }, 'BT NP', 'BR OM ID LB'],
  ['mavizemin', 'Mavi zemin', { b: 'b' }, 'SN', 'VN'],
  ['yesil', 'Yeşil zemin', { b: 'g' }, 'NO', 'AE KR BD IN'],
  ['kirmiziyazi', 'Beyaz, kırmızı yazı', { b: 'w', l: 'b', t: 'r' }, 'BE', 'LS'],
  ['yesilyazi', 'Beyaz, yeşil yazı', { b: 'w', t: 'g' }, 'JP PS', 'BD NG'],
  ['ustmavi', 'Üstte mavi bant', { b: 'w', u: 1 }, 'BR AR UY PY'],
  ['ortaarma', 'Ortada kırmızı arma', { b: 'w', l: 'b', m: 1 }, 'MK ME SI AT HR RS'],
  ['abd', 'Kısa, ABD tipi, desenli', { b: 'w', us: 1, s: 1 }, 'US CA MX PR VI GU MP AS', 'PA DO CR GT'],
  ['onyok', 'Ön plaka yok', { none: 1 }, 'PR PA', 'US CA']] },

{ id: 'direk', partial: 1, tab: 'Elektrik direği', name: 'Elektrik direği', art: 'pole', tall: 1, opts: [
  ['ahsap', 'Ahşap', { m: 'wood' }, 'GB IE IM JE NO SE FI AX EE LV US CA AU ZA LS SZ GH UG PH MY AE OM BM VI AS MP CY GR MN CW', 'AT CH LI DE FR ES HR ME SK SI MT MC KE BO NZ RU MK HU AR UY TR JO LB GE HK LU CL AL BR'],
  ['incedelik', 'İnce uzun delikli beton', { h: 'slit' }, 'PL HU', 'RO'],
  ['genisdelik', 'Geniş delikli beton', { h: 'wide' }, 'RO VN LK', 'BE EC IN NZ'],
  ['igne', 'Kare beton, iğne delikli', { h: 'pin' }, 'TH LA BE', 'LK'],
  ['yuvigne', 'Yuvarlak beton, küçük delikli', { h: 'pin', m: 'round' }, 'KH', 'VN BO'],
  ['merdiven', 'Merdiven basamaklı beton', { h: 'step' }, 'FR ES PT BR PY EC SN ST RE', 'KH BG MK NG'],
  ['oluk', 'Boydan oluklu beton', { h: 'groove' }, 'NZ CL NG', 'TH PH'],
  ['sekizgen', 'Sekizgen beton', { h: 'oct' }, 'MX GU CO', 'BA FR PH'],
  ['kare', 'Düz kare beton', { sq: 1 }, 'RU UA LT KZ KG DO AD IN NP', 'EE UY PR RW'],
  ['yuvarlak', 'Düz yuvarlak beton', { m: 'round' }, 'JP KR TW IT SM BG CZ SK AR PA CR XK EC JO', 'HR DE GE ID PR RS BR BO AT'],
  ['ikili', 'Yan yana bağlı iki direk', { m: 'round', pair: 1 }, 'CZ SK AR', 'IT'],
  ['a', 'A biçiminde iki ayak', { m: 'wood', a: 1 }, 'LV MN AR', 'PL AT'],
  ['blok', 'Beton bloğa bağlı ahşap', { m: 'wood', block: 1 }, 'MN', 'RU SK'],
  ['h', 'H biçiminde çerçeve', { m: 'wood', hf: 1 }, 'IS', 'IE NO SE'],
  ['kafes', 'Metal kafes', { m: 'mesh' }, 'TN IL LB ES BG TR', 'RS SM PH GL'],
  ['sarikafes', 'Parlak sarı metal kafes', { m: 'mesh', c: '#f3c400' }, 'LB'],
  ['metalmerdiven', 'Merdiven gibi metal', { m: 'rungs' }, 'TR', 'JO'],
  ['stobie', 'Stobie: iki çelik, arası beton', { m: 'stobie' }, 'AU'],
  ['capraz', 'Sarı-siyah çapraz şerit', { m: 'round', p: 'diag' }, 'KR TW JP'],
  ['saribant', 'Sarı-siyah yatay bant', { p: 'yk' }, 'CO', 'PE'],
  ['siyahbeyaz', 'Siyah-beyaz bant', { p: 'kw' }, 'IL IN', 'RU'],
  ['beyazalt', 'Altı beyaz boyalı', { p: '#fff' }, 'UA RO CW PY KG RU', 'MP UY KZ'],
  ['siyahalt', 'Altı siyah boyalı', { p: '#111' }, 'BT PE MO AR'],
  ['mavialt', 'Altı mavi boyalı', { m: 'wood', p: '#2a7de1' }, 'ST AS', 'GU KZ'],
  ['yesilpembe', 'Yeşil ya da pembe boyalı', { c: '#2f9e57', p: '#f08bb0' }, 'GT'],
  ['endonezya', 'Siyah, kırmızı-beyaz bantlı', { m: 'round', c: '#222', p: 'rw' }, 'ID'],
  ['kanca', 'Sağlı sollu kancalar', { m: 'wood', t: 'hook' }, 'LV BG', 'HR'],
  ['kus', 'Kuş gibi dizili beyaz izolatör', { m: 'wood', t: 'bird' }, 'ZA', 'LS'],
  ['ucdis', 'Üç dişli tepe', { t: 'tri' }, 'IN RU UY NP IT', 'CZ AU ZA'],
  ['tersucgen', 'Ters üçgen tepe', { m: 'round', t: 'inv' }, 'AL', 'CZ SK RS'],
  ['basamak', 'Ahşap, metal basamak ve sarı etiket', { m: 'wood', peg: 1 }, 'GB IE'],
  ['kapak', 'Ahşap, metal şapkalı', { m: 'wood', cap: 1 }, 'NO SE', 'AX EE'],
  ['yok', 'Sokakta direk yok', { none: 1 }, 'NL DK SG HK', 'FO']] },

{ id: 'duba', partial: 1, tab: 'Yol kenarı dubası', name: 'Yol kenarı dubası (bollard)', art: 'bollard', tall: 1, opts: [
  ['sust', 'Siyah tepe, kırmızı reflektör', { top: 'k', r: 'r' }, 'AL IT AT SI ME BA SM GB IM JE', 'RS RU AE MT'],
  ['skirmizi', 'Siyah bant, kırmızı reflektör', { band: 'k', r: 'r' }, 'HR HU GR MK RS', 'BA ME RU UA AR'],
  ['sacik', 'Siyah bant, beyaz reflektör', { band: 'k', r: 'w' }, 'DE LU SE FI NO EE LV CH LI IL PT', 'FR SN CL'],
  ['sturuncu', 'Siyah bant, turuncu ya da sarı reflektör', { band: 'k', r: 'o' }, 'ES LT', 'PT LV DE SE CO CL KR'],
  ['ikituruncu', 'Üst üste iki turuncu reflektör', { band: 'k', r: 'oo' }, 'CZ SK'],
  ['duzkirmizi', 'Siyahsız, kırmızı reflektör', { r: 'r' }, 'NL TR RO AU CX CY', 'BG GE KE'],
  ['duzturuncu', 'Siyahsız, turuncu reflektör', { r: 'o' }, 'BE AD'],
  ['polonya', 'Eğik kırmızı bant', { band: 'r', r: 'r2' }, 'PL', 'UA'],
  ['fransiz', 'Yuvarlak, tek kırmızı halka', { round: 1, rings: ['r'] }, 'FR SN', 'TN RE EC RW BO'],
  ['ikihalka', 'İki ince kırmızı halka', { round: 1, rings: ['r', 'r'] }, 'EC MC', 'BO'],
  ['yz', 'Düz gövde, çepeçevre kırmızı şerit', { rings: ['r'] }, 'NZ'],
  ['sarireflektor', 'Sarı gövde, beyaz reflektör', { c: 'y', r: 'w' }, 'IS'],
  ['saricubuk', 'Sarı ince çubuk', { c: 'y', thin: 1 }, 'FO'],
  ['danimarka', 'Eğik turuncu şerit, sarı reflektör', { band: 'o', r: 'yb' }, 'DK'],
  ['kbbant', 'Kırmızı-beyaz bantlı', { bands: ['r', 'w'] }, 'BD KH RW', 'GL GH KG'],
  ['sbbant', 'Siyah-beyaz bantlı', { bands: ['k', 'w'] }, 'TH LA ID NP', 'IN KH GE MY'],
  ['ssbant', 'Sarı-siyah bantlı', { bands: ['y', 'k'] }, 'SG ID', 'PH GH BR'],
  ['ybbant', 'Yeşil-beyaz bantlı', { bands: ['g', 'w'] }, 'IE', 'AD JE'],
  ['kirmizitepe', 'Beyaz, kırmızı tepeli', { top: 'r' }, 'VN KH QA', 'PE'],
  ['saritepe', 'Beyaz, sarı tepeli', { top: 'y' }, 'PE', 'BT'],
  ['sariyan', 'Beyaz, bir yanı sarı', { side: 'y' }, 'UY'],
  ['yuvreflektor', 'Tepede yuvarlak reflektör', { disc: 1 }, 'JP KR TW'],
  ['reflektorsuz', 'Eğik siyah çizgi, reflektörsüz', { band: 'k' }, 'KG KZ'],
  ['lobut', 'Lobut biçimli', { pin: 1 }, 'MN'],
  ['siyahayak', 'Kısa, altı siyah taş', { foot: 1 }, 'LK MX', 'AR'],
  ['ikisiyah', 'İki siyah şerit', { rings: ['k', 'k'] }, 'GT', 'CA'],
  ['koyu', 'Koyu gövde, iki kırmızı şerit', { c: 'n', rings: ['r', 'r'] }, 'BE NL'],
  ['okpano', 'Direkte kırmızı-beyaz pano', { board: 1 }, 'ZA BW LS', 'SZ']] },

{ id: 'uyari', tab: 'Tabela', name: 'Uyarı levhası', art: 'warn', opts: [
  ['ucgenbeyaz', 'Üçgen, beyaz zemin', { s: 't', b: '#fff' }, 'AL AD AT BD BE BM BW BG HR CW CZ DK EE FR DE GI GL HU IN IM IL IT JE JO KE KG LA LV LT LU MT MC MN NL NG MK NO PH PT RO RU SM RS SG SK SI ZA ES CH TW TR UG UA AE GB BA ME XK CY FO LI GE KZ LB OM PS QA HK MO NP BT SN TN RE MG ST LS SZ NA RW'],
  ['ucgensari', 'Üçgen, sarı zemin', { s: 't', b: '#ffcf1a' }, 'PL GR SE FI IS KR VN AX', 'GH'],
  ['baklava', 'Sarı baklava', { s: 'd', b: '#ffcf1a' }, 'AR AU BO BR KH CA CL CO EC GU GT ID IE JP MY MX NZ PE PR TH VI US UY AS MP PA CR PY DO LK CX']] },

{ id: 'viraj', partial: 1, tab: 'Tabela', name: 'Viraj oku (chevron)', art: 'chev', opts: [
  ['kb', 'Kırmızı-beyaz', { a: '#d4142a', b: '#fff' }, 'AR AT BE BA BW BG HR CW CZ DK EE SZ FO DE GL HU JO KG LV LS LT MC MN NL MK PH PL RO RU RW SK SI ZA LK TR UA AE VN'],
  ['ss', 'Sarı-siyah', { a: '#111', b: '#ffcf1a' }, 'AS BO BR KH CA CL CO DO EC FI GH GI GU GT IS IN ID IE JP KZ KE LA LU MY MX NZ NG NO OM PA PE PT PR SG KR TW TH VI US UY'],
  ['sb', 'Siyah-beyaz', { a: '#111', b: '#fff' }, 'AL AU BD BM CX GR IM IL IT JE MT ME RS ES CH UG GB'],
  ['mb', 'Mavi-beyaz', { a: '#1557c0', b: '#fff' }, 'AD FR LB QA SN TN']] },

{ id: 'dur', tab: 'Tabela', name: 'Dur levhası yazısı', art: 'stop', opts: [
  ['stop', 'STOP', { t: 'STOP' }, '* -BR -CL -CO -EC -PE -BO -AR -UY -PY -PR -DO -MX -GT -CR -PA -TR -JP -TW -KR -TH -MY -AE -OM -QA -JO -LB -TN -IL -PS', 'AE OM QA JO LB TN KR PR'],
  ['pare', 'PARE', { t: 'PARE' }, 'BR CL CO EC PE BO AR UY PY PR DO'],
  ['alto', 'ALTO', { t: 'ALTO' }, 'MX GT CR PA'],
  ['dur', 'DUR', { t: 'DUR' }, 'TR'],
  ['arret', 'ARRÊT', { t: 'ARRÊT' }, '', 'CA'],
  ['tomare', 'Ters üçgen, Japonca', { t: '止まれ', tri: 1 }, 'JP'],
  ['ting', 'Çince', { t: '停' }, 'TW', 'HK MO'],
  ['kore', 'Korece', { t: '정지' }, 'KR'],
  ['tay', 'Tayca', { t: 'หยุด' }, 'TH'],
  ['berhenti', 'BERHENTI', { t: 'BERHENTI' }, 'MY'],
  ['arap', 'Arapça', { t: 'قف' }, 'AE OM QA JO LB TN', 'PS'],
  ['el', 'Yazısız el işareti', { hand: 1 }, 'IL', 'PS']] },

{ id: 'yazi', tab: 'Yazı', name: 'Alfabe ve harfler', art: 'glyph', opts: [
  ['kiril', 'Kiril', { t: 'Жд' }, 'RU UA BG RS MK KZ KG MN', 'BA ME'],
  ['yunan', 'Yunan', { t: 'Ωλ' }, 'GR CY'],
  ['arap', 'Arap', { t: 'عب' }, 'AE JO LB OM PS QA TN', 'IL'],
  ['ibrani', 'İbrani', { t: 'אש' }, 'IL', 'PS'],
  ['gurcu', 'Gürcü', { t: 'ქვ' }, 'GE'],
  ['japon', 'Japon', { t: 'のカ' }, 'JP'],
  ['cin', 'Çin', { t: '路街' }, 'TW HK MO', 'SG MY CX'],
  ['kore', 'Kore', { t: '한글' }, 'KR'],
  ['tay', 'Tay', { t: 'ไทย' }, 'TH'],
  ['lao', 'Lao', { t: 'ລາວ' }, 'LA'],
  ['khmer', 'Khmer', { t: 'ខ្មែ' }, 'KH'],
  ['devanagari', 'Devanagari', { t: 'हिन' }, 'IN NP'],
  ['bengal', 'Bengal', { t: 'বাং' }, 'BD', 'IN'],
  ['sinhala', 'Sinhala', { t: 'සිං' }, 'LK'],
  ['tamil', 'Tamil', { t: 'தமி' }, 'LK', 'IN SG'],
  ['tibet', 'Tibet (Dzongkha)', { t: 'རྫོང' }, 'BT'],
  ['tr', 'Türkçe ğ ş ı', { t: 'ğşı' }, 'TR'],
  ['oslash', 'İskandinav ø', { t: 'ø' }, 'NO DK FO'],
  ['aring', 'İskandinav å', { t: 'å' }, 'SE NO DK AX', 'FI'],
  ['auml', 'Noktalı ä', { t: 'ä' }, 'DE AT CH LI SE FI EE SK AX', 'LU'],
  ['eth', 'İzlandaca ð', { t: 'ð' }, 'IS FO'],
  ['macar', 'Macarca ő ű', { t: 'őű' }, 'HU'],
  ['leh', 'Lehçe ł', { t: 'ł' }, 'PL'],
  ['cek', 'Çekçe ř ě', { t: 'řě' }, 'CZ'],
  ['hacek', 'Şapkalı č š ž', { t: 'čšž' }, 'CZ SK SI HR BA RS ME LT LV EE'],
  ['romen', 'Romence ș ț', { t: 'șț' }, 'RO'],
  ['leton', 'Letonca ā ņ ķ', { t: 'āņķ' }, 'LV'],
  ['litvan', 'Litvanca ė ų', { t: 'ėų' }, 'LT'],
  ['arnavut', 'Arnavutça ë', { t: 'ë' }, 'AL XK', 'LU NL'],
  ['tilde', 'Portekizce ã õ', { t: 'ãõ' }, 'PT BR ST', 'VN EE'],
  ['enye', 'İspanyolca ñ', { t: 'ñ' }, 'ES MX GT CR PA DO PR CO EC PE BO CL AR UY PY', 'PH'],
  ['vietnam', 'Vietnamca ơ ư', { t: 'ơưạ' }, 'VN']] },

{ id: 'araba', tab: 'Google aracı', name: 'Google aracı ve görüntü', art: 'car', opts: [
  ['snorkel', 'Önde şnorkel görünüyor', { k: 'snorkel' }, 'KE'],
  ['kamp', 'Tavanda kamp malzemesi', { k: 'camp' }, 'MN'],
  ['bant', 'Tavan demirinde siyah bant', { k: 'tape' }, 'GH'],
  ['takip', 'Arkada takip aracı', { k: 'follow' }, 'NG TN', 'PS'],
  ['yarik', 'Gökyüzünde yarık', { k: 'rift' }, 'AL ME', 'SN GL MX'],
  ['pikap', 'Beyaz pikap', { k: 'pickup' }, 'NA'],
  ['tekne', 'Tekneden çekim', { k: 'boat' }, 'GL']] }
].map(g => {
  const opts = g.opts.map(([id, label, art, often, rare = '']) => {
    const codes = often.split(' ').filter(Boolean), cut = new Set(codes.filter(x => x[0] === '-').map(x => x.slice(1)));
    const base = codes[0] === '*' ? window.COUNTRIES.map(c => c.code).filter(c => !cut.has(c)) : codes;
    return { id, label, art, often: new Set(base), rare: new Set(rare.split(' ').filter(Boolean)) };
  });
  return { ...g, opts };
});
