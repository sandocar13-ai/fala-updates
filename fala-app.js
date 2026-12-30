// FALA_CACHE_RELEASE_43
const falaStorage=window.FALA_STORAGE||localStorage;

const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M3 5H10L12 7L14 5H21V20H14L12 22L10 20H3ZM12 7V22','M4 20V12M12 20V4M20 20V8','M3 4V21M8 4V21M13 5L20 21','M3 17V12A9 9 0 0 1 21 12V17M3 13H7V20H3ZM21 13H17V20H21Z','M2 12H4M7 7V17M12 2V22M17 7V17M20 12H22','M3 4H21V17H10L5 21V17H3Z','M4 20L5 15L17 3L21 7L9 19ZM14 6L18 10','M3 12L10 19L21 5']
const icon=j=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="'+paths[j]+'"/></svg>'
let titles=['Primer encuentro','Vocales abiertas y cerradas','Sonidos nasales','Consonantes brasileñas','Ritmo y conversación','Evaluación de la unidad'],topics=['Escucha y presentación','Avó y avô','Não, pão, mão','Minha família','Preguntar y aclarar','Conversación sin guion'],nav=['Inicio','Lecciones','Progreso','Biblioteca'],book=[["FALA    /    LIBRO 1   /   OS SONS DO PORTUGU\u00caS", "Antes de mirar el texto", "D\u00eda 1   /   45 minutos   /   Abre el cuaderno en la p\u00e1gina 1. No leas el solucionario.", "PORTUGU\u00caS BRASILEIRO     /     UNIDAD 01   /   D\u00cdA 1 01", "Audio A   /   L\u00edngua da Gente, di\u00e1logo 64", "Pulsa aqu\u00ed o escanea el c\u00f3digo QR.", "00\u201312 min \u2022 \u00bfQu\u00e9 alcanzas a o\u00edr?", "Escucha tres veces: primero sigue la escena; luego apunta nombres y lugares; por \u00faltimo, verifica una hip\u00f3tesis. Responde el bloque A del cuaderno. No necesitas entender cada palabra.", "12\u201322 min \u2022 Tu primera presentaci\u00f3n", "Oi, eu sou o Jose. Sou do Peru e moro em Lima. Estudo medicina. E voc\u00ea? / Hola, soy Jose. Soy de Per\u00fa y vivo en Lima. Estudio medicina. \u00bfY t\u00fa?", "Eu sou expresa identidad. Sou do Peru expresa origen: de + o = do. Para la ciudad basta em Lima. El art\u00edculo ante el nombre propio var\u00eda seg\u00fan la regi\u00f3n: tambi\u00e9n oir\u00e1s Eu sou Jose.", "22\u201332 min \u2022 Letras para decir tu nombre", "El alfabeto tiene 26 letras. Empieza por las que necesitas: J (jota), O (\u00f3), S (esse), E (\u00e9). Para pedir el deletreo: Como se escreve? Para aclarar: Sem acento. Conserva la escritura de tu propio nombre.", "32\u201345 min \u2022 Ahora sin mirar", "Cambia un dato del ejemplo. Graba 20\u201330 segundos y guarda la primera toma. Completa el bloque B. Anota una palabra que reconociste, pero que todav\u00eda no puedes producir."], ["FALA    /    LIBRO 1   /   OS SONS DO PORTUGU\u00caS", "\u00bfPor qu\u00e9 dos sonidos de o?", "D\u00eda 2   /   45 minutos   /   Escucha antes de mirar la clasificaci\u00f3n.", "PORTUGU\u00caS BRASILEIRO     /     UNIDAD 01   /   D\u00cdA 2 02", "Audio B   /   T\u00e1 Falado, lecci\u00f3n 4 \u00b7 MP3 Audio", "Pulsa aqu\u00ed o escanea el c\u00f3digo QR.", "00\u201312 min \u2022 Escucha selectiva", "Recuerda tu presentaci\u00f3n. Abre MP3 Audio y localiza el di\u00e1logo en portugu\u00e9s. Las explicaciones incluyen ingl\u00e9s: c\u00e9ntrate en las voces brasile\u00f1as. Intenta detectar dos calidades de o.", "12\u201325 min \u2022 La lengua cambia de altura", "En s\u00edlabas t\u00f3nicas distingue siete vocales orales. En el esquema, la izquierda representa la zona anterior de la boca; abajo, mayor apertura.", "i   vida u   rua", "e   m\u00eas o   av\u00f4", "\u025b   caf\u00e9 \u0254   av\u00f3", "a   casa", "25\u201335 min \u2022 Prueba frente a un espejo", "Di av\u00f4 (abuelo) y av\u00f3 (abuela). Mant\u00e9n los labios redondeados, pero abre un poco m\u00e1s la mand\u00edbula en av\u00f3. En m\u00eas y caf\u00e9 observa el mismo contraste de apertura sin redondear los labios.", "35\u201345 min \u2022 \u00bfQu\u00e9 cambia?", "Graba Meu av\u00f4 mora aqui y Minha av\u00f3 mora aqui. Repite sin el posesivo. Completa la p\u00e1gina 2. El dibujo representa la vocal t\u00f3nica, no toda la palabra."], ["FALA    /    LIBRO 1   /   OS SONS DO PORTUGU\u00caS", "N\u00e3o, p\u00e3o, m\u00e3o", "D\u00eda 3   /   45 minutos   /   C\u00f3mo distinguir la nasalidad sin a\u00f1adir una ene", "PORTUGU\u00caS BRASILEIRO     /     UNIDAD 01   /   D\u00cdA 3 03", "00\u201310 min \u2022 Vuelve al audio A", "Escucha el final del di\u00e1logo. Intenta aislar la palabra que designa al animal. Vuelve a escuchar para localizar tamb\u00e9m. \u00bfLa \u00faltima s\u00edlaba te suena igual que una e seguida de una m en espa\u00f1ol?", "10\u201320 min \u2022 El recorrido del aire", "En una vocal oral el velo del paladar se eleva y limita el paso de aire hacia la nariz. En una nasal desciende y parte del aire pasa tambi\u00e9n por la nariz. No necesitas aumentar el volumen.", "En p\u00e3o y m\u00e3o, \u00e3o forma un diptongo nasal: hay un movimiento entre dos sonidos en una sola s\u00edlaba. No lo dividas en dos golpes ni agregues una n espa\u00f1ola al final.", "20\u201330 min \u2022 Tres pistas de escritura", "La tilde de nasalidad (~) aparece en n\u00e3o y m\u00e3e. Tambi\u00e9n hay nasalidad en bem y bom, aunque no veas ~. En cama la m comienza la segunda s\u00edlaba; no es el mismo patr\u00f3n que en campo.", "30\u201340 min \u2022 Un pedido en la cafeter\u00eda", "A: Voc\u00ea quer caf\u00e9? / \u00bfQuieres caf\u00e9?", "B: N\u00e3o, obrigado. Quero um p\u00e3o e um suco. / No, gracias. Quiero un pan y un jugo.", "Para pedir con m\u00e1s cortes\u00eda: Eu queria um p\u00e3o, por favor. Cambia el pedido por \u00e1gua o caf\u00e9. Mant\u00e9n la respuesta negativa si rechazas la primera opci\u00f3n.", "40\u201345 min \u2022 Salida", "Resuelve la p\u00e1gina 3 y graba una respuesta que incluya n\u00e3o y p\u00e3o. Ma\u00f1ana intenta reconstruirla sin mirar."], ["FALA    /    LIBRO 1   /   OS SONS DO PORTUGU\u00caS", "Minha fam\u00edlia", "D\u00eda 4   /   45 minutos   /   Consonantes que no se leen como en espa\u00f1ol", "PORTUGU\u00caS BRASILEIRO     /     UNIDAD 01   /   D\u00cdA 4 04", "00\u201310 min \u2022 Reconstruye", "Recupera el pedido de ayer. Escucha el audio A y busca dos palabras con nh. Comprueba solo despu\u00e9s con la transcripci\u00f3n de la p\u00e1gina 6.", "10\u201325 min \u2022 Cuatro contrastes \u00fatiles", "NH / minha, banho, manh\u00e3. Parte de la \u00f1 espa\u00f1ola como aproximaci\u00f3n. En Brasil tambi\u00e9n puedes o\u00edr una transici\u00f3n nasal m\u00e1s suave.", "LH / filho, trabalho. Lleva la lengua hacia el paladar y deja escapar el aire por los lados. Practica primero ilha y despu\u00e9s filha. Evita convertirlo en dos s\u00edlabas adicionales.", "CH / chave, chegar. Suele sonar como el comienzo de show, sin el cierre inicial de la ch espa\u00f1ola.", "J / janela, ajuda. Parte del sonido de ch en chave y a\u00f1ade vibraci\u00f3n en la garganta. No uses la jota espa\u00f1ola.", "25\u201335 min \u2022 Una familia ficticia", "Minha irm\u00e3 trabalha em Lima. Meu irm\u00e3o mora no Brasil. / Mi hermana trabaja en Lima. Mi hermano vive en Brasil.", "Meu y minha concuerdan con lo que sigue. Di meu filho y minha filha. Cambia qui\u00e9n vive en Brasil y qui\u00e9n trabaja en Lima.", "35\u201345 min \u2022 Un detalle regional", "En muchos acentos, dia y tia comienzan con sonidos parecidos a dji y tchi. En otros no. Aprende a reconocer ambas variantes. Completa el cuaderno sin penalizar una variante regional comprensible."], ["FALA    /    LIBRO 1   /   OS SONS DO PORTUGU\u00caS", "Una pregunta cambia la escena", "D\u00eda 5   /   45 minutos   /   Ritmo, acento y estrategias para no abandonar la conversaci\u00f3n", "PORTUGU\u00caS BRASILEIRO     /     UNIDAD 01   /   D\u00cdA 5 05", "00\u201310 min \u2022 Escucha y marca", "Reproduce A. Da un toque con el dedo en la s\u00edlaba m\u00e1s fuerte de cada nombre. Despu\u00e9s escucha una pregunta completa y rep\u00edtela sin detenerte en cada palabra.", "10\u201320 min \u2022 El acento no siempre se escribe", "En estas gu\u00edas las may\u00fasculas marcan la s\u00edlaba fuerte, no la ortograf\u00eda: NO-me, ci-DA-de, vo-C\u00ca, M\u00c9-di-co y me-di-CI-na. Las vocales finales no acentuadas pueden sonar m\u00e1s d\u00e9biles: en muchos acentos, la o final de moro se acerca a u.", "20\u201330 min \u2022 Habla por grupos", "Bom dia! / Meu nome \u00e9 Jose. / Sou do Peru. / E voc\u00ea, / de onde \u00e9? Las barras indican puntos posibles de pausa, no cortes obligatorios. Graba una versi\u00f3n lenta y otra a velocidad c\u00f3moda.", "30\u201340 min \u2022 Cuando no entiendes", "Pode repetir, por favor? / \u00bfPuede repetir, por favor?", "Pode falar mais devagar? / \u00bfPuede hablar m\u00e1s despacio?", "Voc\u00ea disse Lima ou Lins? / \u00bfDijo Lima o Lins?", "Elige una estrategia seg\u00fan el problema: repetir, bajar el ritmo o confirmar una palabra. Despu\u00e9s responde a la pregunta original.", "40\u201345 min \u2022 Misi\u00f3n", "Completa la p\u00e1gina 5. Env\u00eda a un compa\u00f1ero ficticio un mensaje de voz breve para conocer su ciudad y sus estudios."], ["FALA    /    LIBRO 1   /   OS SONS DO PORTUGU\u00caS", "Primer encuentro en Brasil", "D\u00eda 6   /   45 minutos   /   Evaluaci\u00f3n sin apuntes   /   No abras los enlaces hasta que corresponda.", "PORTUGU\u00caS BRASILEIRO     /     UNIDAD 01   /   D\u00cdA 6 06", "00\u201310 min \u2022 Recuperaci\u00f3n", "Escucha A una vez y resume en espa\u00f1ol qui\u00e9n habla y de qu\u00e9. El audio ya es conocido: esta parte mide recuerdo y escucha combinados, no comprensi\u00f3n de un audio nuevo.", "10\u201320 min \u2022 Lectura y escritura", "Abre la p\u00e1gina 6 del cuaderno. Lee el mensaje de Clara y responde sin copiar el modelo del d\u00eda 1. Revisa si contestaste todas las preguntas.", "20\u201335 min \u2022 Conversaci\u00f3n", "Pide a otra persona que lea en orden aleatorio las preguntas del cuaderno. Si estudias solo, tapa las preguntas y descubre una a la vez. Graba todo en una toma. Repite cambiando de ciudad.", "35\u201345 min \u2022 Revisi\u00f3n", "Compara tus grabaciones. \u00bfD\u00f3nde te deten\u00edas antes? \u00bfQu\u00e9 pregunta puedes contestar sin traducir? Punt\u00faa la tarea y decide qu\u00e9 repetir. Consulta los enlaces solo despu\u00e9s de terminar.", "Transcripci\u00f3n del audio A   /   University of Texas", "Pulsa aqu\u00ed o escanea el c\u00f3digo QR.", "Referencia de vocales   /   T\u00e1 Falado, suplemento 1", "Pulsa aqu\u00ed o escanea el c\u00f3digo QR."]]
let quiz=[
[['¿Qué transporte están esperando?','El autobús|El metro|El tren',0,'Esperando o ônibus significa esperando el autobús.'],['Sou ___ Peru.','de|do|da',1,'De + o se contrae en do.'],['¿Con quién vive Claudio?','Sus padres|Su hermana|Su tía y su perro',2,'Escucha tia y cachorrinho.']],
[['¿Cuál tiene o abierta?','avô|avó|mês',1,'Avó es abuela; avô es abuelo.'],['¿Dónde suena /ɛ/?','café|mês|vida',0,'La é de café es abierta.']],
[['¿Cuántas sílabas tiene pão?','Dos|Una|Tres',1,'ão forma un diptongo nasal.'],['¿Cuál tiene nasalidad sin ~?','casa|rua|bom',2,'La m final indica nasalidad.']],
[['Completa: mi__a irmã','nh|lh|ch',0,'Minha significa mi, en femenino.'],['¿En cuál vibra la garganta al iniciar?','chave|janela',1,'La j portuguesa es sonora.']],
[['Pide que hablen más despacio.','Onde mora?|Pode repetir?|Pode falar mais devagar?',2,'Devagar significa despacio.'],['¿Dónde recae el acento en medicina?','me|ci|na',1,'me-di-CI-na.']],
[['Clara: Sou de Recife e moro em São Paulo. ¿Dónde vive?','São Paulo|Recife',0,'Moro em indica residencia.'],['¿Cómo preguntas por el origen?','Onde você mora?|De onde você é?',1,'De onde pregunta de dónde viene.'],['Completa: ___ irmão trabalha em Lima.','Minha|Meu',1,'Irmão es masculino.']]]
let tasks=['Escribe tu presentación y luego grábala con tu celular.','Escribe una frase sobre cada abuelo. Léelas en voz alta.','Rechaza café y pide pan y jugo.','Describe a dos familiares usando nh y lh.','Pide que repitan algo y confirma una ciudad.','Contesta a Clara: De onde você é? Onde você mora? O que você estuda? Añade una pregunta propia.']
let models=['Sou do Peru, moro em Lima e estudo medicina.','Meu avô mora aqui. Minha avó mora em Lima.','Não, obrigado. Quero um pão e um suco.','Minha irmã trabalha em Lima. Meu irmão mora no Brasil.','Pode repetir? Você disse Lima ou Lins?','Oi, Clara! Sou do Peru, moro em Lima e estudo medicina. E você, o que estuda?']
const week=[
['¿Cómo se escribe?','Nombre y apellido','Qual é o seu sobrenome? É Lima. Como se escreve? Ele, i, eme, a.',
'Nome es nombre; sobrenome es apellido. No lo confundas con apelido, que suele significar apodo. Para pedir que alguien deletree, usa Pode soletrar?',
'A (a), B (bê), C (cê), D (dê), E (é), F (efe), G (gê), H (agá), I (i), J (jota), K (cá), L (ele), M (eme), N (ene), O (ó), P (pê), Q (quê), R (erre), S (esse), T (tê), U (u), V (vê), W (dáblio), X (xis), Y (ípsilon), Z (zê). Hay variantes regionales.',
'Deletrea LIMA y SILVA sin mirar. Luego imagina que han escrito Lina: ¿qué letra debes corregir?',
['¿Qué solicita la recepción?','Apodo|Apellido|Edad',1,'Sobrenome es apellido.'],['¿Cómo aclaras Lima frente a Lina?','Com eme, não com ene.|Com ene, não com eme.',0,'Eme es M; ene es N.'],'Presenta a Ana Lima y deletrea su apellido como si fueras ella.','Sou a Ana Lima. Meu sobrenome é Lima: ele, i, eme, a.'],
['Al otro lado del teléfono','Dígitos y confirmación','Qual é o ramal? É dois, meia, zero, sete. Pode repetir? Dois, meia, zero, sete.',
'Ramal significa extensión telefónica. Para preguntar el número: Qual é o número do seu telefone? Para verificarlo: É isso mesmo?',
'0 zero · 1 um · 2 dois · 3 três · 4 quatro · 5 cinco · 6 seis · 7 sete · 8 oito · 9 nove. Al dictar cifras en Brasil también oirás meia por seis, de meia dúzia. No lo uses para contar seis personas.',
'Dicta 6390 y 9306. Haz una pausa, invierte el orden y vuelve a decirlos.',
['¿Qué extensión escuchaste?','2067|2607|2670',1,'Meia representa el seis en este dictado.'],['¿Cómo dirías seis alumnos?','Meia alunos|Seis alunos',1,'Usa seis para la cantidad.'],'Dicta la extensión ficticia 4062 y pide confirmación.','Quatro, zero, meia, dois. É isso mesmo?'],
['Tu ficha de inscripción','Edad y datos básicos','Quantos anos você tem? Tenho vinte e dois anos. Você mora em Recife? Não, moro em Lima.',
'Para la edad usa ter: eu tenho, você tem. Para el origen usa ser y para la residencia, morar. Sou de Recife no significa necesariamente que viva allí.',
'10 dez · 11 onze · 12 doze · 13 treze · 14 quatorze · 15 quinze · 16 dezesseis · 17 dezessete · 18 dezoito · 19 dezenove · 20 vinte · 30 trinta. Une decenas y unidades con e: vinte e cinco.',
'Lee esta ficha: Bia, 23 anos, de Natal, residente em São Paulo. Responde como Bia tres preguntas sobre sus datos.',
['¿Qué edad tiene quien habla en el audio?','12|20|22',2,'Vinte e dois equivale a 22.'],['¿Cómo expresa Bia dónde vive?','Moro em São Paulo.|Sou de São Paulo.',0,'Moro em indica residencia.'],'Escribe la presentación de Bia incluyendo edad, origen y residencia.','Sou a Bia. Tenho vinte e três anos. Sou de Natal e moro em São Paulo.'],
['Una dirección digital','Correo y correcciones','Seu e-mail é ana ponto lima arroba exemplo ponto com? Quase. É ana ponto silva arroba exemplo ponto com.',
'Arroba es @, ponto es punto, hífen es guion y sublinhado es guion bajo. Quase significa casi. Escucha la parte que cambia antes de anotar.',
'Para rectificar: Não é X, é Y. Para pedir una nueva lectura: Pode ler de novo? Para confirmar: Isso mesmo! Practica la diferencia entre solicitar y confirmar.',
'Lee lu.souza@example.org en voz alta. Cambia un solo carácter y explica el cambio sin repetir toda la dirección.',
['¿Qué parte corrige la hablante?','El apellido|El dominio|El nombre',0,'Sustituye Lima por Silva.'],['¿Qué significa ponto?','@|.|-',1,'Ponto es el punto.'],"Corrige el nombre Ana por Bia y conserva Silva. Dicta bia.silva@example.org.",'Não é Ana, é Bia. Bia ponto Silva arroba example ponto org.'],
['Cambio de horario','Días y horas','A aula é na terça às oito? Mudou. Agora é na quinta às oito e meia da manhã.',
'Segunda, terça, quarta, quinta y sexta corresponden a lunes a viernes. Puedes añadir -feira. Sábado y domingo llevan no: no sábado. Para un día laboral: na quinta-feira.',
'À uma = a la una. Às oito = a las ocho. Às oito e meia = a las ocho y media. Aquí meia se refiere a media hora, no al dígito seis. Mudou indica que algo cambió.',
'Di el horario anterior y el nuevo. Pregunta si es por la mañana o la tarde. Después cambia la hora a las nueve.',
['¿Cuándo es ahora la clase?','Martes 08:00|Jueves 08:30|Viernes 08:30',1,'Quinta es jueves.'],['¿Cómo dices a la una?','Às uma|À uma',1,'Una hora es singular.'],'Confirma el nuevo día y hora con una pregunta.','Então, a aula é na quinta às oito e meia da manhã, certo?'],
['Misión: matrícula','Evaluación de la semana','Oi, aqui é da secretaria. Sua matrícula está confirmada. A aula passou de segunda para quarta, às nove da manhã. Se tiver dúvidas, ligue para o ramal cinco, meia, dois.',
'Escucha dos veces sin abrir la transcripción. Anota el motivo del mensaje, el día anterior, el nuevo horario y la extensión. Luego contrasta tus notas.',
'Ficha ficticia: Rui Melo, 24 anos, de Belém, mora em Lima. En la lista aparece Rui Mello. Representa ambos papeles y corrige el apellido. Confirma el nuevo horario sin leer.',
'Grábate 45 segundos. Puntúa de 0 a 2 la comprensión, los datos, la claridad y tu reacción al error. Repite mañana cambiando un dato si necesitas ayuda.',
['¿Qué día debes asistir?','Lunes|Martes|Miércoles',2,'Passou de segunda para quarta: cambió de lunes a miércoles.'],['¿Cuál es la extensión?','562|552|526',0,'Cinco, meia, dois.'], 'Como Rui, corrige tu apellido, di tu edad y confirma el día y la hora.','Meu sobrenome é Melo, com um ele só. Tenho vinte e quatro anos. Confirmo a aula na quarta às nove da manhã.']]
for(let [title,topic,voice,x,y,z,q,r,t,m] of week){
 titles.push(title);topics.push(topic);quiz.push([q,r]);tasks.push(t);models.push(m)
 book.push(['',topic,'','','00–10 min • Escucha dos veces y anota los datos','10–25 min • Observa el contraste',x,y,'25–35 min • Habla sin leer',z,'35–45 min • Practica y revisa','Responde las preguntas y escribe tu versión. Compárala con el ejemplo y vuelve a decirla sin mirar.'])
}
function listen(i){let a=classData(i).audio;return soundButtons(a)+'<details><summary>Ver transcripción</summary>'+a+'</details>'}






nav.push('Memoria')
paths.push('M3 7H17V21H3ZM7 3H21V17M7 12H13M7 16H11')
const deck=`Preséntate y di que eres de Perú.|Meu nome é Jose. Sou do Peru.
Pregunta dónde vive alguien.|Onde você mora?
Di que estudias medicina en Lima.|Estudo medicina em Lima.
Mi abuela vive aquí.|Minha avó mora aqui.
Mi abuelo vive en Lima.|Meu avô mora em Lima.
Pide un café, por favor.|Um café, por favor.
Rechaza el café con cortesía.|Não, obrigado. ‧ Não, obrigada.
Pide un pan y un jugo.|Quero um pão e um suco.
Pregunta si quiere agua.|Você quer água?
Mi hermana trabaja en Lima.|Minha irmã trabalha em Lima.
Mi hermano vive en Brasil.|Meu irmão mora no Brasil.
Pregunta dónde está la llave.|Onde está a chave?
Pide que repitan la pregunta.|Pode repetir a pergunta, por favor?
Pide que hablen más despacio.|Pode falar mais devagar?
Confirma si dijeron Lima o Lins.|Você disse Lima ou Lins?
Pregunta de dónde es Clara.|Clara, de onde você é?
Pregunta qué estudia tu interlocutor.|O que você estuda?
Di que eres de Recife pero vives en São Paulo.|Sou de Recife, mas moro em São Paulo.
Pregunta por el apellido.|Qual é o seu sobrenome?
Pide que deletreen un nombre.|Pode soletrar o nome?
Aclara que Lima se escribe con M, no con N.|Lima é com eme, não com ene.
Pregunta por la extensión telefónica.|Qual é o ramal?
Dicta 4062 en una llamada.|Quatro, zero, meia, dois.
Pregunta si el número es correcto.|O número está certo?
Pregunta la edad.|Quantos anos você tem?
Di que tienes 23 años.|Tenho vinte e três anos.
Di que eres de Natal y vives en Lima.|Sou de Natal e moro em Lima.
Pide que vuelvan a leer un correo.|Pode ler o e-mail de novo?
Corrige el nombre: es Bia, no Ana.|Não é Ana, é Bia.
Confirma que es exactamente eso.|Isso mesmo!
La clase es el jueves a las ocho y media.|A aula é na quinta às oito e meia.
Pregunta si es por la mañana o por la tarde.|É de manhã ou à tarde?
La clase cambió al lunes.|A aula mudou para segunda-feira.
Confirma que tu matrícula está lista.|Minha matrícula está confirmada.
Di que la clase pasó del lunes al miércoles.|A aula passou de segunda para quarta.
Corrige el apellido Melo: lleva una sola L.|Meu sobrenome é Melo, com um ele só.`.split('\n').map(x=>x.split('|'))
const course=[[["Personas y lugares", "Para ubicar usa estar; para identificar, ser. Em + o = no, em + a = na. En plural ajusta artículo y verbo: os alunos estão. En este ejemplo, «no» no expresa negación: para negar usa não.", "Ubica a dos compañeros y pregunta en qué piso está la profesora."], ["Onde estão os alunos?", "¿Dónde están los alumnos?"], ["Eles estão na biblioteca.", "Están en la biblioteca."], ["A professora também está lá?", "¿La profesora también está allí?"], ["Não, ela está no segundo andar.", "No, está en el segundo piso."], ["Quem é aquele rapaz?", "¿Quién es ese chico?"], ["É o colega da Ana.", "Es el compañero de Ana."]], [["Agenda", "Para la hora usa é uma o são duas. Una cita es às duas, pero à uma. Ter indica disponibilidad y estar livre expresa tu estado. Daqui a indica cuánto falta.", "Reprograma una reunión porque tienes clase y acuerda otra hora."], ["Você tem tempo amanhã?", "¿Tienes tiempo mañana?"], ["Tenho aula às duas.", "Tengo clase a las dos."], ["E depois da aula?", "¿Y después de la clase?"], ["Estou livre às quatro.", "Estoy libre a las cuatro."], ["Pode ser na sexta?", "¿Puede ser el viernes?"], ["Combinado, até sexta!", "De acuerdo, ¡hasta el viernes!"]], [["Rutinas", "Presente con eu: estudar → estudo, comer → como, abrir → abro. Ir y fazer cambian: vou, faço. Para frecuencia usa sempre, às vezes y nunca; no añadas não antes de nunca si empieza la frase.", "Contrasta tu rutina entre semana con la del sábado."], ["A que horas você acorda?", "¿A qué hora despiertas?"], ["Acordo às seis nos dias úteis.", "Me despierto a las seis los días laborables."], ["Como você vai à faculdade?", "¿Cómo vas a la universidad?"], ["Vou de ônibus e volto a pé.", "Voy en autobús y vuelvo a pie."], ["Você sempre faz isso?", "¿Siempre haces eso?"], ["Aos sábados, estudo em casa.", "Los sábados estudio en casa."]], [["Vivienda", "En el habla cotidiana tem puede significar hay. En escritura formal puedes usar há. Fica expresa ubicación estable. Seu puede ser ambiguo: o quarto dela identifica a la dueña.", "Pregunta al propietario por internet y elige entre dos habitaciones."], ["Ainda tem um quarto livre?", "¿Todavía hay una habitación libre?"], ["Há dois quartos disponíveis.", "Hay dos habitaciones disponibles."], ["Qual deles fica perto da cozinha?", "¿Cuál queda cerca de la cocina?"], ["O menor fica ao lado dela.", "El menor está a su lado."], ["A internet está incluída no aluguel?", "¿Internet está incluido en el alquiler?"], ["Sim, mas a luz é paga à parte.", "Sí, pero la electricidad se paga aparte."]], [["En la cafetería", "Queria suaviza un pedido presente. Posso pregunta por permiso y pode solicita algo al interlocutor. En precios, reais es el plural de real. A conta es lo que pides al terminar.", "Resuelve un pedido agotado, confirma el precio y pide la cuenta."], ["Eu queria um suco de laranja.", "Quisiera un jugo de naranja."], ["Acabou. Pode ser de manga?", "Se acabó. ¿Puede ser de mango?"], ["Pode sim. Quanto custa?", "Sí, está bien. ¿Cuánto cuesta?"], ["Custa oito reais.", "Cuesta ocho reales."], ["Posso pagar com cartão?", "¿Puedo pagar con tarjeta?"], ["Claro. Quer a nota fiscal?", "Claro. ¿Quiere el comprobante?"]], [["Por la ciudad", "Con você, orienta con siga, vire y desça. Até marca el límite del trayecto; perto de y longe de admiten contracciones: perto do mercado. À direita indica el lado.", "Guía a alguien desde una parada hasta una farmacia y confirma la última esquina."], ["Como chego à estação?", "¿Cómo llego a la estación?"], ["Siga em frente até o sinal.", "Siga de frente hasta el semáforo."], ["Viro à esquerda ali?", "¿Giro a la izquierda allí?"], ["Não, vire à direita.", "No, gire a la derecha."], ["Fica longe do mercado?", "¿Queda lejos del mercado?"], ["Fica bem em frente a ele.", "Queda justo enfrente."]], [["Lo que pasó ayer", "El pretérito perfeito presenta hechos acabados: cheguei, comi, saí. Fui puede ser de ir o ser según contexto. Tive y fiz son pasados de ter y fazer.", "Cuenta cuatro hechos terminados de un turno ficticio en orden cronológico."], ["Como foi o plantão de ontem?", "¿Cómo fue la guardia de ayer?"], ["Cheguei cedo e fui à reunião.", "Llegué temprano y fui a la reunión."], ["Você teve uma pausa?", "¿Tuviste una pausa?"], ["Tive dez minutos para almoçar.", "Tuve diez minutos para almorzar."], ["O que você fez depois?", "¿Qué hiciste después?"], ["Fiz o relatório e saí às oito.", "Hice el informe y salí a las ocho."]], [["Antes y ahora", "Imperfecto: estudava, morava, fazia, era. Úsalo para el fondo o un hábito. Para un hecho puntual combina quando con el perfecto: eu lia quando ele chegou.", "Narra una costumbre que cambió por un acontecimiento inesperado."], ["Onde você morava antes?", "¿Dónde vivías antes?"], ["Morava perto da faculdade.", "Vivía cerca de la universidad."], ["Por que você se mudou?", "¿Por qué te mudaste?"], ["O aluguel aumentou de repente.", "El alquiler subió de repente."], ["E como era o bairro?", "¿Y cómo era el barrio?"], ["Era tranquilo e tinha muitas árvores.", "Era tranquilo y tenía muchos árboles."]], [["Cambiar de planes", "Ir en presente + infinitivo expresa planes: vou viajar, vamos estudar. Sin la a española entre verbos. Daqui a dois dias mira al futuro; há dois dias mira al pasado.", "Cancela una visita y ofrece dos fechas posibles con hora."], ["Você vai viajar amanhã?", "¿Vas a viajar mañana?"], ["Vou ficar em casa.", "Me quedaré en casa."], ["Vamos remarcar a visita?", "¿Reprogramamos la visita?"], ["Posso ir na terça ou na quinta.", "Puedo ir el martes o el jueves."], ["Que tal quinta de manhã?", "¿Qué tal el jueves por la mañana?"], ["Vou reservar esse horário.", "Voy a reservar ese horario."]], [["Relatos breves", "Porque da un motivo; por que pregunta por él. Mas opone ideas y então introduce una consecuencia. Depois ordena los hechos sin afirmar causalidad.", "Convierte una demora en un mensaje de tres frases con motivo y solución."], ["Por que você chegou tarde?", "¿Por qué llegaste tarde?"], ["Perdi o ônibus porque saí tarde.", "Perdí el autobús porque salí tarde."], ["Mas você avisou a equipe?", "¿Pero avisaste al equipo?"], ["Sim, então a reunião começou sem mim.", "Sí, entonces la reunión empezó sin mí."], ["E o que aconteceu depois?", "¿Y qué pasó después?"], ["Uma colega me passou as anotações.", "Una compañera me pasó los apuntes."]], [["Cambio de turno", "De… para… contrasta el horario anterior con el nuevo. Por isso conecta causa y efecto. Para confirmar detalles repite lugar y hora como pregunta en vez de responder solo sim.", "Explica a un compañero ausente el cambio de turno y pide confirmación."], ["Mudaram o nosso plantão?", "¿Cambiaron nuestra guardia?"], ["Passou de sábado para domingo.", "Pasó del sábado al domingo."], ["Continua na mesma unidade?", "¿Sigue en la misma unidad?"], ["Não, agora é na unidade central.", "No, ahora es en la unidad central."], ["Então nos vemos às sete lá?", "¿Entonces nos vemos allí a las siete?"], ["Isso, por isso vou sair mais cedo.", "Así es, por eso saldré más temprano."]], [["Peticiones formales", "Poderia + infinitivo suaviza un pedido. Precisar de precede a un sustantivo, pero precisar + infinitivo no suele llevar de en Brasil. Prazo significa plazo, no fecha de inicio.", "Solicita una constancia por escrito y pregunta por el plazo de entrega."], ["Como posso ajudar?", "¿Cómo puedo ayudar?"], ["Preciso de uma declaração de matrícula.", "Necesito una constancia de matrícula."], ["Você já preencheu o formulário?", "¿Ya llenaste el formulario?"], ["Sim. Poderia confirmar o prazo?", "Sí. ¿Podría confirmar el plazo?"], ["Fica pronto em dois dias úteis.", "Estará listo en dos días laborables."], ["Agradeço pela ajuda.", "Le agradezco la ayuda."]], [["Elegir un curso", "Gostar exige de incluso antes de un verbo. Por presenta un motivo y para una finalidad o destinatario. Por + a se contrae en pela; de + o, en do.", "Explica tu elección de curso, a quién va dirigido y qué objetivo persigues."], ["Por que escolheu este curso?", "¿Por qué elegiste este curso?"], ["Escolhi pela experiência da equipe.", "Lo elegí por la experiencia del equipo."], ["Para quem é o curso?", "¿Para quién es el curso?"], ["É para estudantes de medicina.", "Es para estudiantes de medicina."], ["Você gosta de estudar em grupo?", "¿Te gusta estudiar en grupo?"], ["Sim, preciso praticar para melhorar.", "Sí, necesito practicar para mejorar."]], [["Defender una elección", "Compara con mais… do que y menos… do que. Para igualdad usa tão… quanto. Melhor y pior ya son comparativos. Acho que introduce opinión, no certeza.", "Compara dos cursos y responde a una objeción sobre el precio."], ["Qual programa você prefere?", "¿Qué programa prefieres?"], ["Acho que o primeiro é mais completo.", "Creo que el primero es más completo."], ["Mas não é mais caro que o outro?", "¿Pero no es más caro que el otro?"], ["É, mas oferece mais prática.", "Sí, pero ofrece más práctica."], ["E o horário do segundo?", "¿Y el horario del segundo?"], ["É tão flexível quanto o do primeiro.", "Es tan flexible como el del primero."]], [["Del chat al correo", "Tá y pra son frecuentes al hablar. En una solicitud académica, prefiere está y para. A gente usa verbo singular: a gente vai. Nós vamos mantiene el plural.", "Reescribe el intercambio como un correo a la coordinación, con saludo y cierre."], ["Oi, tá tudo certo pra amanhã?", "Hola, ¿todo listo para mañana?"], ["A gente vai se encontrar às dez.", "Nos vamos a reunir a las diez."], ["Dá pra mudar a sala?", "¿Se puede cambiar el aula?"], ["Vou falar com a coordenação.", "Hablaré con la coordinación."], ["Você me avisa depois?", "¿Me avisas después?"], ["Aviso assim que tiver uma resposta.", "Te aviso en cuanto tenga una respuesta."]], [["Localizar una molestia", "Dói se refiere a una parte en singular; doem, al plural. En portugués suele bastar el artículo: meu braço dói o estou com dor no braço. Evita transformar una descripción en un diagnóstico.", "Resume dónde está la molestia y aclara qué lado señaló la persona."], ["O que está incomodando você?", "¿Qué le está molestando?"], ["Estou com dor no ombro.", "Me duele el hombro."], ["Pode mostrar onde dói?", "¿Puede señalar dónde le duele?"], ["Aqui, do lado esquerdo.", "Aquí, del lado izquierdo."], ["Dói em outro lugar também?", "¿Le duele también en otro lugar?"], ["Não, só aqui.", "No, solo aquí."]], [["Reconstruir el tiempo", "Desde indica un inicio: desde ontem. Há y faz introducen una duración: há três dias, faz três dias. Con este sentido se mantienen en singular. De vez em quando señala intermitencia.", "Ordena inicio, cambio y estado actual sin añadir una causa."], ["Desde quando sente isso?", "¿Desde cuándo siente eso?"], ["Começou há três dias.", "Empezó hace tres días."], ["A sensação é constante?", "¿La sensación es constante?"], ["Não, vai e volta.", "No, va y viene."], ["O que mudou desde ontem?", "¿Qué cambió desde ayer?"], ["Agora acontece com mais frequência.", "Ahora sucede con mayor frecuencia."]], [["Escuchar sin sugerir", "Una pregunta abierta invita a narrar. Después usa una cerrada para precisar. En vez de proponer una explicación, retoma las palabras de la persona: o que quer dizer com…?", "Conduce una entrevista breve con una pregunta abierta, una aclaración y una confirmación."], ["O que trouxe você aqui hoje?", "¿Qué le trae hoy por aquí?"], ["Tenho sentido uma coisa estranha.", "He estado sintiendo algo extraño."], ["Como você descreveria essa sensação?", "¿Cómo describiría esa sensación?"], ["Parece que tudo gira.", "Parece que todo gira."], ["Isso já aconteceu antes?", "¿Esto ya le había ocurrido?"], ["Foi a primeira vez.", "Fue la primera vez."]], [["Presentar un relato", "Relata que atribuye información al hablante. Nega indica una negación explícita; não foi informado solo indica que falta un dato. No intercambies las dos expresiones.", "Resume el caso ficticio en tercera persona, separando lo referido de lo desconocido."], ["Qual foi a queixa principal?", "¿Cuál fue el motivo principal de consulta?"], ["A pessoa relata que está cansada.", "La persona refiere que está cansada."], ["Ela informou quando começou?", "¿Indicó cuándo empezó?"], ["Disse que começou na segunda-feira.", "Dijo que empezó el lunes."], ["E quanto ao sono?", "¿Y en cuanto al sueño?"], ["Esse dado não foi informado.", "No se informó ese dato."]], [["Variación en el habla", "Reconoce tô por estou y a gente por nós. En Brasil se oyen tanto tu como você. Las formas varían regionalmente. No atribuyas un origen a alguien por una sola palabra.", "Convierte las expresiones coloquiales a un registro neutro y aclara el punto de encuentro."], ["Tô chegando. Cadê vocês?", "Ya estoy llegando. ¿Dónde están ustedes?"], ["A gente tá perto da entrada.", "Estamos cerca de la entrada."], ["Qual delas? Tem duas aqui.", "¿Cuál de ellas? Aquí hay dos."], ["A que fica perto do ponto de ônibus.", "La que queda cerca de la parada de autobús."], ["Ah, vocês estão do outro lado!", "¡Ah, están del otro lado!"], ["Isso, vamos esperar aqui.", "Sí, vamos a esperar aquí."]], [["Lectura académica", "En este estudio didáctico ficticio, distingue objetivo, resultado y limitación. Porém introduce contraste. Portanto anuncia una conclusión. Una diferencia observada no basta para afirmar una causa.", "Resume el estudio en lenguaje cotidiano sin presentar el resultado como una ley general."], ["O que o estudo comparou?", "¿Qué comparó el estudio?"], ["Comparou duas formas de revisão.", "Comparó dos formas de repaso."], ["Qual grupo lembrou mais palavras?", "¿Qué grupo recordó más palabras?"], ["O grupo que revisou em dias diferentes.", "El grupo que repasó en días distintos."], ["Podemos generalizar esse resultado?", "¿Podemos generalizar ese resultado?"], ["Não, pois a amostra era pequena.", "No, porque la muestra era pequeña."]], [["Entrevista académica", "Pretendo expresa intención, no fingimiento. Gostaria de suaviza una aspiración. Para dar evidencia concreta combina una experiencia pasada con lo que aprendiste y tu objetivo futuro.", "Contesta una entrevista de un minuto e incluye un aprendizaje concreto."], ["Por que quer participar do programa?", "¿Por qué quiere participar en el programa?"], ["Gostaria de aprender com a equipe.", "Me gustaría aprender del equipo."], ["Que experiência você traz?", "¿Qué experiencia aporta?"], ["Organizei oficinas para estudantes.", "Organicé talleres para estudiantes."], ["O que aprendeu com isso?", "¿Qué aprendió de eso?"], ["Aprendi a ouvir antes de explicar.", "Aprendí a escuchar antes de explicar."]], [["Transmitir un aviso", "Selecciona destinatario, cambio y acción. Até sexta incluye el límite indicado, a partir de sexta marca inicio. No copies todo el audio: conserva lo necesario para actuar.", "Escribe a alguien que faltó. Incluye el nuevo lugar, la hora y el plazo para confirmar."], ["Você recebeu o aviso do seminário?", "¿Recibiste el aviso del seminario?"], ["Sim, agora será no auditório central.", "Sí, ahora será en el auditorio central."], ["O horário também mudou?", "¿Cambió también el horario?"], ["Não, continua às três da tarde.", "No, sigue a las tres de la tarde."], ["Até quando precisamos confirmar?", "¿Hasta cuándo debemos confirmar?"], ["Até sexta, por e-mail.", "Hasta el viernes, por correo."]], [["Balance final", "Integra pasado, presente y futuro. Antes eu precisava… contrasta con agora consigo… Se + futuro de subjuntivo expresa una condición posible: se eu tiver tempo, vou praticar.", "Presenta tu trayectoria, resuelve un cambio de fecha y explica tu siguiente meta sin leer. Compara tu grabación con el día uno."], ["Como você estudava no início?", "¿Cómo estudiabas al principio?"], ["Precisava traduzir quase tudo.", "Necesitaba traducir casi todo."], ["E o que consegue fazer agora?", "¿Y qué logras hacer ahora?"], ["Consigo conversar sem seguir um roteiro.", "Puedo conversar sin seguir un guion."], ["E se a entrevista mudar de data?", "¿Y si la entrevista cambia de fecha?"], ["Vou confirmar o horário e reorganizar a agenda.", "Confirmaré el horario y reorganizaré la agenda."]]]
const units=['Os sons do português','Dados pessoais',...course.map(c=>c[0][0])]
const modes=['Escucha','Vocabulario','Gramática','Conversación','Escritura','Evaluación']
const owner=deck.map((_,k)=>Math.floor(k/3))
const stages=[
['Escucha sin leer. Identifica a los interlocutores y el dato que cambia o se aclara. Escucha otra vez y anota las palabras que reconoces.','Resume en español la escena y transcribe la segunda intervención.'],
['Busca tres expresiones que puedas reutilizar. Oculta el texto e intenta decirlas a partir del español. Luego sustituye una palabra manteniendo la intención.','Escribe dos expresiones del diálogo y su traducción. Crea una variante propia.'],
['Localiza en el diálogo un ejemplo de la regla. Di el ejemplo en voz alta, cambia un detalle y explica qué parte de la oración cambia y por qué.','Copia un ejemplo, explica la regla en español y escribe una frase nueva.'],
['Interpreta al segundo hablante. Escucha solo las preguntas con el simulador y graba tus respuestas. Intercambia los papeles y vuelve a practicar.','Escribe tus tres respuestas sin copiar literalmente el diálogo.'],
['Imagina que alguien no pudo escuchar el intercambio. Redacta un mensaje de cuatro frases para esa persona. Incluye un dato confirmado y una pregunta para aclarar lo que falta.','Redacta tu mensaje en portugués. Subraya mentalmente quién hace qué y cuándo.'],
['Sin consultar el guion, escucha una vez, resuelve la misión y responde las preguntas. Repite al día siguiente con un dato distinto.','']]
course.forEach((c,u)=>{
 let [[name,rule,mission],...lines]=c
 lines.forEach(([pt,es],d)=>{
 let i=titles.length,all=lines.map(x=>x[0]),full=all.join(' '),prompt=stages[d][1]||mission
 let sound=d===1?all.slice(2,5).join(' '):d===2?all.slice(0,4).join(' '):d===3?all.filter((_,n)=>n%2===0).join(' '):full
 week.push([name,modes[d],sound]);titles.push(modes[d]+' · '+name);topics.push(['Reconocer la situación','Recuperar expresiones','Construir frases','Responder sin guion','Escribir un mensaje','Resolver la misión'][d])
 deck.push([es,pt]);owner.push(i)
 let ref=lines.map(([p,e])=>p+' / '+e)
 book.push(['',name,'','','00–10 min • Recuperación',i===12?'Presenta tu nombre y pregunta la hora sin leer.':'Recuerda la frase anterior: '+deck[deck.length-2][0],'10–20 min • '+modes[d],stages[d][0],'20–30 min • Clave de la semana',rule,'30–45 min • Producción',prompt,'Comprueba el sentido después de responder:',...ref])
 let questions=[]
 for(let j=0;j<(d===5?5:3);j++){
 let n=(d+2*j+(j>=3?1:0))%6,reverse=(d+j)%2===1,[p,e]=lines[n],ans=reverse?p:e
 let variants=[lines[(n+2)%6][reverse?0:1],lines[(n+4)%6][reverse?0:1]],pos=(u+d+j*2)%3
 let q=(reverse?'¿Cómo lo dirías en portugués? ':'¿Qué significa? ')+(reverse?e:p)
 if((d===2||d===5)&&j===0){
 let words=p.split(' '),idx=words.findIndex(x=>x.length>=3);if(idx<0)idx=0
 ans=words[idx];words[idx]='___';q='Reconstruye el diálogo: '+words.join(' ')+' / '+e
 variants=[...new Set(all.join(' ').split(' ').filter(w=>w.toLowerCase()!==ans.toLowerCase()))].slice(-2)
 }
 if(d===0&&j===0){q='¿Cuál es la primera frase del audio?';ans=all[0];variants=[all[2],all[4]]}
 variants.splice(pos,0,ans);questions.push([q,variants.join('|'),pos,p+' / '+e])
 }
 quiz.push(questions);tasks.push(prompt)
 models.push([lines[1].join(' / '),ref.slice(2,4).join(' '),rule+' Ejemplo: '+all[1],all.filter((_,n)=>n%2).join(' '),'Referencia para revisar los datos: '+all.filter((_,n)=>n%2).join(' '),'Revisa el contenido con este diálogo de referencia: '+full][d])
 })
})
nav.push('Audio','Simulador','Ruta')
paths.push(paths[4],paths[6],paths[2])
const pick=(fn,n,labels)=>'<select aria-label="Seleccionar tema" onchange="'+fn+'(Number(this.value))">'+labels.map((x,j)=>'<option value="'+j+'" '+(n===j?'selected':'')+'>'+(j+1)+' · '+x+'</option>').join('')+'</select>'

const [openers,sounds]=[["Oi, tudo bem? Eu sou a Ana. E você? Oi, Ana! Eu sou o Cláudio. Você também está esperando o ônibus? Sim. De onde você é? Sou do Peru, mas moro em Lima. E você, Cláudio? Sou de Recife. Moro com a minha tia e o meu cachorrinho. E o que você estuda? Estudo medicina. E você?", "Minha avó toma café. Meu avô toma chá. Um café para ela e um chá para ele, por favor.", "Você quer um café? Não, obrigado. Quero um pão e um suco. E um copo de água? Sim, por favor.", "Minha irmã trabalha em Lima. Meu irmão mora no Brasil com a minha filha. Onde está a chave da casa?", "Pode repetir a pergunta, por favor? Onde você estuda medicina? Pode falar mais devagar? Você disse Lima ou Lins? Lima.", "Oi, sou a Clara. Sou de Recife e moro em São Paulo. Meu irmão trabalha em Lima. De onde você é? Onde você mora? O que você estuda?"], ["Oi, tudo bem? Eu sou a Ana. E você? Oi, Ana! Eu sou o Cláudio. Você também está esperando o ônibus? Sim. De onde você é? Sou do Peru, mas moro em Lima. E você, Cláudio? Sou de Recife. Moro com a minha tia e o meu cachorrinho. E o que você estuda? Estudo medicina. E você?", "Minha avó toma café. Meu avô toma chá. Um café para ela e um chá para ele, por favor.", "Você quer um café? Não, obrigado. Quero um pão e um suco. E um copo de água? Sim, por favor.", "Minha irmã trabalha em Lima. Meu irmão mora no Brasil com a minha filha. Onde está a chave da casa?", "Pode repetir a pergunta, por favor? Onde você estuda medicina? Pode falar mais devagar? Você disse Lima ou Lins? Lima.", "Oi, sou a Clara. Sou de Recife e moro em São Paulo. Meu irmão trabalha em Lima. De onde você é? Onde você mora? O que você estuda?", "Qual é o seu sobrenome? É Lima. Como se escreve? Ele, i, eme, a.", "Qual é o ramal? É dois, meia, zero, sete. Pode repetir? Dois, meia, zero, sete.", "Quantos anos você tem? Tenho vinte e dois anos. Você mora em Recife? Não, moro em Lima.", "Seu e-mail é ana ponto lima arroba exemplo ponto com? Quase. É ana ponto silva arroba exemplo ponto com.", "A aula é na terça às oito? Mudou. Agora é na quinta às oito e meia da manhã.", "Oi, aqui é da secretaria. Sua matrícula está confirmada. A aula passou de segunda para quarta, às nove da manhã. Se tiver dúvidas, ligue para o ramal cinco, meia, dois.", "Onde estão os alunos? Eles estão na biblioteca. A professora também está lá? Não, ela está no segundo andar. Quem é aquele rapaz? É o colega da Ana.", "A professora também está lá? Não, ela está no segundo andar. Quem é aquele rapaz?", "Onde estão os alunos? Eles estão na biblioteca. A professora também está lá? Não, ela está no segundo andar.", "Onde estão os alunos? A professora também está lá? Quem é aquele rapaz?", "Você tem tempo amanhã? Tenho aula às duas. E depois da aula? Estou livre às quatro. Pode ser na sexta? Combinado, até sexta!", "E depois da aula? Estou livre às quatro. Pode ser na sexta?", "Você tem tempo amanhã? Tenho aula às duas. E depois da aula? Estou livre às quatro.", "Você tem tempo amanhã? E depois da aula? Pode ser na sexta?", "A que horas você acorda? Acordo às seis nos dias úteis. Como você vai à faculdade? Vou de ônibus e volto a pé. Você sempre faz isso? Aos sábados, estudo em casa.", "Como você vai à faculdade? Vou de ônibus e volto a pé. Você sempre faz isso?", "A que horas você acorda? Acordo às seis nos dias úteis. Como você vai à faculdade? Vou de ônibus e volto a pé.", "A que horas você acorda? Como você vai à faculdade? Você sempre faz isso?", "Ainda tem um quarto livre? Há dois quartos disponíveis. Qual deles fica perto da cozinha? O menor fica ao lado dela. A internet está incluída no aluguel? Sim, mas a luz é paga à parte.", "Qual deles fica perto da cozinha? O menor fica ao lado dela. A internet está incluída no aluguel?", "Ainda tem um quarto livre? Há dois quartos disponíveis. Qual deles fica perto da cozinha? O menor fica ao lado dela.", "Ainda tem um quarto livre? Qual deles fica perto da cozinha? A internet está incluída no aluguel?", "Eu queria um suco de laranja. Acabou. Pode ser de manga? Pode sim. Quanto custa? Custa oito reais. Posso pagar com cartão? Claro. Quer a nota fiscal?", "Pode sim. Quanto custa? Custa oito reais. Posso pagar com cartão?", "Eu queria um suco de laranja. Acabou. Pode ser de manga? Pode sim. Quanto custa? Custa oito reais.", "Eu queria um suco de laranja. Pode sim. Quanto custa? Posso pagar com cartão?", "Como chego à estação? Siga em frente até o sinal. Viro à esquerda ali? Não, vire à direita. Fica longe do mercado? Fica bem em frente a ele.", "Viro à esquerda ali? Não, vire à direita. Fica longe do mercado?", "Como chego à estação? Siga em frente até o sinal. Viro à esquerda ali? Não, vire à direita.", "Como chego à estação? Viro à esquerda ali? Fica longe do mercado?", "Como foi o plantão de ontem? Cheguei cedo e fui à reunião. Você teve uma pausa? Tive dez minutos para almoçar. O que você fez depois? Fiz o relatório e saí às oito.", "Você teve uma pausa? Tive dez minutos para almoçar. O que você fez depois?", "Como foi o plantão de ontem? Cheguei cedo e fui à reunião. Você teve uma pausa? Tive dez minutos para almoçar.", "Como foi o plantão de ontem? Você teve uma pausa? O que você fez depois?", "Onde você morava antes? Morava perto da faculdade. Por que você se mudou? O aluguel aumentou de repente. E como era o bairro? Era tranquilo e tinha muitas árvores.", "Por que você se mudou? O aluguel aumentou de repente. E como era o bairro?", "Onde você morava antes? Morava perto da faculdade. Por que você se mudou? O aluguel aumentou de repente.", "Onde você morava antes? Por que você se mudou? E como era o bairro?", "Você vai viajar amanhã? Vou ficar em casa. Vamos remarcar a visita? Posso ir na terça ou na quinta. Que tal quinta de manhã? Vou reservar esse horário.", "Vamos remarcar a visita? Posso ir na terça ou na quinta. Que tal quinta de manhã?", "Você vai viajar amanhã? Vou ficar em casa. Vamos remarcar a visita? Posso ir na terça ou na quinta.", "Você vai viajar amanhã? Vamos remarcar a visita? Que tal quinta de manhã?", "Por que você chegou tarde? Perdi o ônibus porque saí tarde. Mas você avisou a equipe? Sim, então a reunião começou sem mim. E o que aconteceu depois? Uma colega me passou as anotações.", "Mas você avisou a equipe? Sim, então a reunião começou sem mim. E o que aconteceu depois?", "Por que você chegou tarde? Perdi o ônibus porque saí tarde. Mas você avisou a equipe? Sim, então a reunião começou sem mim.", "Por que você chegou tarde? Mas você avisou a equipe? E o que aconteceu depois?", "Mudaram o nosso plantão? Passou de sábado para domingo. Continua na mesma unidade? Não, agora é na unidade central. Então nos vemos às sete lá? Isso, por isso vou sair mais cedo.", "Continua na mesma unidade? Não, agora é na unidade central. Então nos vemos às sete lá?", "Mudaram o nosso plantão? Passou de sábado para domingo. Continua na mesma unidade? Não, agora é na unidade central.", "Mudaram o nosso plantão? Continua na mesma unidade? Então nos vemos às sete lá?", "Como posso ajudar? Preciso de uma declaração de matrícula. Você já preencheu o formulário? Sim. Poderia confirmar o prazo? Fica pronto em dois dias úteis. Agradeço pela ajuda.", "Você já preencheu o formulário? Sim. Poderia confirmar o prazo? Fica pronto em dois dias úteis.", "Como posso ajudar? Preciso de uma declaração de matrícula. Você já preencheu o formulário? Sim. Poderia confirmar o prazo?", "Como posso ajudar? Você já preencheu o formulário? Fica pronto em dois dias úteis.", "Por que escolheu este curso? Escolhi pela experiência da equipe. Para quem é o curso? É para estudantes de medicina. Você gosta de estudar em grupo? Sim, preciso praticar para melhorar.", "Para quem é o curso? É para estudantes de medicina. Você gosta de estudar em grupo?", "Por que escolheu este curso? Escolhi pela experiência da equipe. Para quem é o curso? É para estudantes de medicina.", "Por que escolheu este curso? Para quem é o curso? Você gosta de estudar em grupo?", "Qual programa você prefere? Acho que o primeiro é mais completo. Mas não é mais caro que o outro? É, mas oferece mais prática. E o horário do segundo? É tão flexível quanto o do primeiro.", "Mas não é mais caro que o outro? É, mas oferece mais prática. E o horário do segundo?", "Qual programa você prefere? Acho que o primeiro é mais completo. Mas não é mais caro que o outro? É, mas oferece mais prática.", "Qual programa você prefere? Mas não é mais caro que o outro? E o horário do segundo?", "Oi, tá tudo certo pra amanhã? A gente vai se encontrar às dez. Dá pra mudar a sala? Vou falar com a coordenação. Você me avisa depois? Aviso assim que tiver uma resposta.", "Dá pra mudar a sala? Vou falar com a coordenação. Você me avisa depois?", "Oi, tá tudo certo pra amanhã? A gente vai se encontrar às dez. Dá pra mudar a sala? Vou falar com a coordenação.", "Oi, tá tudo certo pra amanhã? Dá pra mudar a sala? Você me avisa depois?", "O que está incomodando você? Estou com dor no ombro. Pode mostrar onde dói? Aqui, do lado esquerdo. Dói em outro lugar também? Não, só aqui.", "Pode mostrar onde dói? Aqui, do lado esquerdo. Dói em outro lugar também?", "O que está incomodando você? Estou com dor no ombro. Pode mostrar onde dói? Aqui, do lado esquerdo.", "O que está incomodando você? Pode mostrar onde dói? Dói em outro lugar também?", "Desde quando sente isso? Começou há três dias. A sensação é constante? Não, vai e volta. O que mudou desde ontem? Agora acontece com mais frequência.", "A sensação é constante? Não, vai e volta. O que mudou desde ontem?", "Desde quando sente isso? Começou há três dias. A sensação é constante? Não, vai e volta.", "Desde quando sente isso? A sensação é constante? O que mudou desde ontem?", "O que trouxe você aqui hoje? Tenho sentido uma coisa estranha. Como você descreveria essa sensação? Parece que tudo gira. Isso já aconteceu antes? Foi a primeira vez.", "Como você descreveria essa sensação? Parece que tudo gira. Isso já aconteceu antes?", "O que trouxe você aqui hoje? Tenho sentido uma coisa estranha. Como você descreveria essa sensação? Parece que tudo gira.", "O que trouxe você aqui hoje? Como você descreveria essa sensação? Isso já aconteceu antes?", "Qual foi a queixa principal? A pessoa relata que está cansada. Ela informou quando começou? Disse que começou na segunda-feira. E quanto ao sono? Esse dado não foi informado.", "Ela informou quando começou? Disse que começou na segunda-feira. E quanto ao sono?", "Qual foi a queixa principal? A pessoa relata que está cansada. Ela informou quando começou? Disse que começou na segunda-feira.", "Qual foi a queixa principal? Ela informou quando começou? E quanto ao sono?", "Tô chegando. Cadê vocês? A gente tá perto da entrada. Qual delas? Tem duas aqui. A que fica perto do ponto de ônibus. Ah, vocês estão do outro lado! Isso, vamos esperar aqui.", "Qual delas? Tem duas aqui. A que fica perto do ponto de ônibus. Ah, vocês estão do outro lado!", "Tô chegando. Cadê vocês? A gente tá perto da entrada. Qual delas? Tem duas aqui. A que fica perto do ponto de ônibus.", "Tô chegando. Cadê vocês? Qual delas? Tem duas aqui. Ah, vocês estão do outro lado!", "O que o estudo comparou? Comparou duas formas de revisão. Qual grupo lembrou mais palavras? O grupo que revisou em dias diferentes. Podemos generalizar esse resultado? Não, pois a amostra era pequena.", "Qual grupo lembrou mais palavras? O grupo que revisou em dias diferentes. Podemos generalizar esse resultado?", "O que o estudo comparou? Comparou duas formas de revisão. Qual grupo lembrou mais palavras? O grupo que revisou em dias diferentes.", "O que o estudo comparou? Qual grupo lembrou mais palavras? Podemos generalizar esse resultado?", "Por que quer participar do programa? Gostaria de aprender com a equipe. Que experiência você traz? Organizei oficinas para estudantes. O que aprendeu com isso? Aprendi a ouvir antes de explicar.", "Que experiência você traz? Organizei oficinas para estudantes. O que aprendeu com isso?", "Por que quer participar do programa? Gostaria de aprender com a equipe. Que experiência você traz? Organizei oficinas para estudantes.", "Por que quer participar do programa? Que experiência você traz? O que aprendeu com isso?", "Você recebeu o aviso do seminário? Sim, agora será no auditório central. O horário também mudou? Não, continua às três da tarde. Até quando precisamos confirmar? Até sexta, por e-mail.", "O horário também mudou? Não, continua às três da tarde. Até quando precisamos confirmar?", "Você recebeu o aviso do seminário? Sim, agora será no auditório central. O horário também mudou? Não, continua às três da tarde.", "Você recebeu o aviso do seminário? O horário também mudou? Até quando precisamos confirmar?", "Como você estudava no início? Precisava traduzir quase tudo. E o que consegue fazer agora? Consigo conversar sem seguir um roteiro. E se a entrevista mudar de data? Vou confirmar o horário e reorganizar a agenda.", "E o que consegue fazer agora? Consigo conversar sem seguir um roteiro. E se a entrevista mudar de data?", "Como você estudava no início? Precisava traduzir quase tudo. E o que consegue fazer agora? Consigo conversar sem seguir um roteiro.", "Como você estudava no início? E o que consegue fazer agora? E se a entrevista mudar de data?", "Meu nome é Jose. Sou do Peru.", "Onde você mora?", "Estudo medicina em Lima.", "Minha avó mora aqui.", "Meu avô mora em Lima.", "Um café, por favor.", "Não, obrigado.", "Quero um pão e um suco.", "Você quer água?", "Minha irmã trabalha em Lima.", "Meu irmão mora no Brasil.", "Onde está a chave?", "Pode repetir a pergunta, por favor?", "Pode falar mais devagar?", "Você disse Lima ou Lins?", "Clara, de onde você é?", "O que você estuda?", "Sou de Recife, mas moro em São Paulo.", "Qual é o seu sobrenome?", "Pode soletrar o nome?", "Lima é com eme, não com ene.", "Qual é o ramal?", "Quatro, zero, meia, dois.", "O número está certo?", "Quantos anos você tem?", "Tenho vinte e três anos.", "Sou de Natal e moro em Lima.", "Pode ler o e-mail de novo?", "Não é Ana, é Bia.", "Isso mesmo!", "A aula é na quinta às oito e meia.", "É de manhã ou à tarde?", "A aula mudou para segunda-feira.", "Minha matrícula está confirmada.", "A aula passou de segunda para quarta.", "Meu sobrenome é Melo, com um ele só.", "Onde estão os alunos?", "Eles estão na biblioteca.", "A professora também está lá?", "Não, ela está no segundo andar.", "Quem é aquele rapaz?", "É o colega da Ana.", "Você tem tempo amanhã?", "Tenho aula às duas.", "E depois da aula?", "Estou livre às quatro.", "Pode ser na sexta?", "Combinado, até sexta!", "A que horas você acorda?", "Acordo às seis nos dias úteis.", "Como você vai à faculdade?", "Vou de ônibus e volto a pé.", "Você sempre faz isso?", "Aos sábados, estudo em casa.", "Ainda tem um quarto livre?", "Há dois quartos disponíveis.", "Qual deles fica perto da cozinha?", "O menor fica ao lado dela.", "A internet está incluída no aluguel?", "Sim, mas a luz é paga à parte.", "Eu queria um suco de laranja.", "Acabou. Pode ser de manga?", "Pode sim. Quanto custa?", "Custa oito reais.", "Posso pagar com cartão?", "Claro. Quer a nota fiscal?", "Como chego à estação?", "Siga em frente até o sinal.", "Viro à esquerda ali?", "Não, vire à direita.", "Fica longe do mercado?", "Fica bem em frente a ele.", "Como foi o plantão de ontem?", "Cheguei cedo e fui à reunião.", "Você teve uma pausa?", "Tive dez minutos para almoçar.", "O que você fez depois?", "Fiz o relatório e saí às oito.", "Onde você morava antes?", "Morava perto da faculdade.", "Por que você se mudou?", "O aluguel aumentou de repente.", "E como era o bairro?", "Era tranquilo e tinha muitas árvores.", "Você vai viajar amanhã?", "Vou ficar em casa.", "Vamos remarcar a visita?", "Posso ir na terça ou na quinta.", "Que tal quinta de manhã?", "Vou reservar esse horário.", "Por que você chegou tarde?", "Perdi o ônibus porque saí tarde.", "Mas você avisou a equipe?", "Sim, então a reunião começou sem mim.", "E o que aconteceu depois?", "Uma colega me passou as anotações.", "Mudaram o nosso plantão?", "Passou de sábado para domingo.", "Continua na mesma unidade?", "Não, agora é na unidade central.", "Então nos vemos às sete lá?", "Isso, por isso vou sair mais cedo.", "Como posso ajudar?", "Preciso de uma declaração de matrícula.", "Você já preencheu o formulário?", "Sim. Poderia confirmar o prazo?", "Fica pronto em dois dias úteis.", "Agradeço pela ajuda.", "Por que escolheu este curso?", "Escolhi pela experiência da equipe.", "Para quem é o curso?", "É para estudantes de medicina.", "Você gosta de estudar em grupo?", "Sim, preciso praticar para melhorar.", "Qual programa você prefere?", "Acho que o primeiro é mais completo.", "Mas não é mais caro que o outro?", "É, mas oferece mais prática.", "E o horário do segundo?", "É tão flexível quanto o do primeiro.", "Oi, tá tudo certo pra amanhã?", "A gente vai se encontrar às dez.", "Dá pra mudar a sala?", "Vou falar com a coordenação.", "Você me avisa depois?", "Aviso assim que tiver uma resposta.", "O que está incomodando você?", "Estou com dor no ombro.", "Pode mostrar onde dói?", "Aqui, do lado esquerdo.", "Dói em outro lugar também?", "Não, só aqui.", "Desde quando sente isso?", "Começou há três dias.", "A sensação é constante?", "Não, vai e volta.", "O que mudou desde ontem?", "Agora acontece com mais frequência.", "O que trouxe você aqui hoje?", "Tenho sentido uma coisa estranha.", "Como você descreveria essa sensação?", "Parece que tudo gira.", "Isso já aconteceu antes?", "Foi a primeira vez.", "Qual foi a queixa principal?", "A pessoa relata que está cansada.", "Ela informou quando começou?", "Disse que começou na segunda-feira.", "E quanto ao sono?", "Esse dado não foi informado.", "Tô chegando. Cadê vocês?", "A gente tá perto da entrada.", "Qual delas? Tem duas aqui.", "A que fica perto do ponto de ônibus.", "Ah, vocês estão do outro lado!", "Isso, vamos esperar aqui.", "O que o estudo comparou?", "Comparou duas formas de revisão.", "Qual grupo lembrou mais palavras?", "O grupo que revisou em dias diferentes.", "Podemos generalizar esse resultado?", "Não, pois a amostra era pequena.", "Por que quer participar do programa?", "Gostaria de aprender com a equipe.", "Que experiência você traz?", "Organizei oficinas para estudantes.", "O que aprendeu com isso?", "Aprendi a ouvir antes de explicar.", "Você recebeu o aviso do seminário?", "Sim, agora será no auditório central.", "O horário também mudou?", "Não, continua às três da tarde.", "Até quando precisamos confirmar?", "Até sexta, por e-mail.", "Como você estudava no início?", "Precisava traduzir quase tudo.", "E o que consegue fazer agora?", "Consigo conversar sem seguir um roteiro.", "E se a entrevista mudar de data?", "Vou confirmar o horário e reorganizar a agenda.", "Meu nome é José.", "Sou do Peru.", "Moro em Lima.", "Estudo medicina.", "De onde você é?", "E você?", "Como se escreve?", "Jota, ó, esse, é.", "Sou de Recife, mas moro em Lima.", "Não, obrigada.", "avó", "avô", "pão", "pau", "caro", "carro", "casa", "caça", "mala", "malha", "canto", "cato", "Me dói o braço.", "Onde exatamente dói?", "Bem aqui, no cotovelo direito.", "Quando começou?", "Ontem à tarde, depois da aula.", "A dor fica só aí ou aparece em outro lugar?", "Fica só no cotovelo.", "Relata dor localizada no cotovelo direito desde ontem à tarde, após a aula.", "Dor no cotovelo esquerdo após uma queda.", "Ando com uma tosse chata.", "Há quanto tempo você está com tosse?", "Faz cinco dias.", "Em que momento do dia você percebe mais a tosse?", "À noite, quando vou dormir.", "O que mudou desde o início?", "Nos dois primeiros dias, eu também tossia de manhã.", "Refere tosse há cinco dias, mais perceptível à noite. Nos dois primeiros dias, também ocorria pela manhã.", "Tosse exclusivamente noturna desde ontem.", "Às vezes fico meio tonto.", "Quando você diz “tonto”, como é essa sensação?", "Parece que o chão está se mexendo.", "Quanto tempo isso costuma durar?", "Alguns segundos. Nunca marquei no relógio.", "Quando foi a última vez?", "Hoje cedo.", "Descreve sensação de movimento do chão por alguns segundos, sem duração exata. Último episódio hoje cedo.", "Relata que perdeu a consciência durante dois minutos.", "Ultimamente acordo cansada.", "Como tem sido seu sono?", "Acordo várias vezes durante a noite.", "Quando começou a perceber isso?", "Há umas duas semanas.", "Como isso afeta seu dia?", "Tenho dificuldade para me concentrar nas aulas.", "Refere cansaço ao acordar, despertares noturnos há cerca de duas semanas e dificuldade de concentração nas aulas.", "Dorme a noite toda sem interrupções e não percebe mudanças durante o dia.", "Já passei por uma cirurgia.", "Que cirurgia foi essa?", "Foi uma cirurgia no joelho.", "Você se lembra de quando foi?", "Foi em 2019, acho que em maio.", "De qual lado foi a cirurgia?", "No joelho esquerdo.", "Relata cirurgia no joelho esquerdo em 2019, possivelmente em maio.", "Cirurgia no joelho direito em maio de 2019, com data confirmada.", "Uso um remédio todos os dias.", "Você lembra o nome do remédio?", "Não lembro. A caixa ficou em casa.", "Quem costuma organizar seus remédios?", "Eu mesmo.", "Como podemos confirmar o nome depois?", "Posso trazer a caixa na próxima consulta.", "Relata uso diário de um medicamento cujo nome não recorda. Diz que pode trazer a embalagem na próxima consulta.", "Nega uso de medicamentos.", "Vim acompanhar minha filha.", "O que você percebeu em casa?", "Vi que ela comeu menos ontem.", "O que ela contou para você?", "Disse que estava sem fome.", "Quem estava com ela hoje de manhã?", "O pai. Eu estava no trabalho.", "A mãe relata que a filha comeu menos ontem e disse estar sem fome. Segundo a mãe, a criança ficou com o pai hoje de manhã.", "A mãe observou pessoalmente a criança durante toda a manhã de hoje.", "Queria corrigir uma informação.", "Qual informação ficou errada?", "No papel diz que a dor começou hoje.", "Quando começou de fato?", "Anteontem. Hoje ela ficou mais forte.", "Então começou anteontem e piorou hoje, certo?", "Isso mesmo.", "Esclarece que a dor começou anteontem, com piora hoje. Confirma o resumo apresentado.", "A dor surgiu hoje e melhorou desde então.", "Você chega a São Paulo. Na esteira há duas malas azuis. Uma tem uma fita amarela. A outra tem uma fita verde. Você se lembra de uma coisa: sua mala tem uma etiqueta com o nome Jose.", "A mala com a fita verde é de Joana. Na outra, você lê seu nome. Ao levantar a mala, percebe que a alça está solta. Você tira uma foto antes de sair.", "O funcionário pergunta pelo seu comprovante. Você mostra o papel. Ele confere o número e aponta para uma terceira mala, ainda no carrinho. É a sua! As duas da esteira são de outras pessoas.", "Ana, sua colega de curso, espera na entrada da estação. Ela manda uma mensagem: “Estou de casaco vermelho. Não precisa correr. O próximo trem só sai às dez.” São nove e vinte. Você vê uma padaria.", "Você pede dois cafés. “Só temos um copo para viagem”, diz o atendente. Ana já tomou café em casa. Então você leva um café para você e dois pães de queijo para dividir.", "Você vê um casaco vermelho. “Ana?” A mulher sorri: “Sou a irmã dela. A Ana foi comprar as passagens.” Vocês se sentam perto da bilheteria e esperam a volta de Ana.", "A aula começa às oito. No celular, você lê “Rua das Flores, 130”. Mas o bilhete que Ana escreveu ontem diz 103. Às sete e meia, você chega à rua. Os dois prédios têm um portão azul. Você precisa confirmar o endereço antes de entrar.", "“O número 130 é o endereço antigo”, explica a atendente. “Hoje estamos no 103, mas a entrada dos alunos fica na rua lateral.” Você dá a volta na quadra e chega antes da chamada.", "“A escola se mudou, mas hoje o professor reservou nosso auditório”, responde o porteiro. Você confere a lista do evento. Seu nome está lá. Desta vez, a aula é no prédio antigo.", "É sábado. Você visita um apartamento perto da faculdade. O aluguel inclui água e internet. A luz é cobrada à parte. A proprietária oferece dois quartos pelo mesmo preço. Um dá para a avenida e recebe sol de manhã. O outro fica nos fundos, longe do trânsito. À noite, você costuma estudar em voz alta.", "O quarto é silencioso, mas a parede é fina. Do outro lado mora uma estudante que dorme cedo. Vocês combinam que, depois das dez, você vai ensaiar suas apresentações na sala de estudos do térreo.", "Com a janela fechada, quase não se ouvem os carros. A proprietária avisa que a janela só abre pela metade. Você decide voltar numa tarde quente para avaliar a ventilação antes de assinar o contrato.", "Na quarta-feira, você recebe um áudio de Ana: “Sei que você pediu folga no sábado. A minha apresentação foi antecipada e agora caiu justamente nesse dia. Será que a gente consegue trocar os horários? Posso assumir sua sexta à noite.” A escala ainda não foi atualizada, e toda troca precisa ser confirmada pela coordenação.", "A coordenadora responde que a troca é possível, desde que os dois enviem a solicitação por escrito até o meio-dia. Você envia sua parte às onze. Ana envia a dela quinze minutos depois. À tarde, chega a escala corrigida.", "Você não pode assumir o sábado inteiro. Bruno se oferece para cobrir a manhã se você ficar à tarde. Ana aceita a ideia, mas, quando vocês saem da reunião, ainda não há resposta da coordenação.", "Durante uma aula de comunicação, uma atriz interpreta uma paciente. Ela explica: “Senti uma coisa estranha na segunda, mas só faltei ao trabalho na quarta.” No rascunho de um colega está escrito que tudo começou na quarta. A professora pede que você esclareça a diferença sem sugerir uma resposta à atriz.", "“Na segunda, eu estava voltando para casa quando percebi aquilo. Na terça, trabalhei normalmente. Na quarta, preferi ficar em casa.” Você separa a sequência em três frases e pede à atriz que confira o resumo. Ela concorda.", "“Era como se o chão estivesse balançando. Não sei por quanto tempo.” Você registra as palavras da atriz e volta às datas já mencionadas. A professora pergunta qual informação continua sem resposta.", "No seminário de educação, uma colega apresenta um levantamento fictício. Vinte estudantes escolheram entre revisar em grupo ou estudar sozinhos. No fim do mês, o primeiro grupo lembrou mais palavras. O título provisório do cartaz diz: “Estudar em grupo melhora a memória de todos”. Ana olha para você e pergunta se o título diz mais do que os dados permitem.", "A colega abre outra tabela. Quase todos os participantes do grupo já tinham estudado português, ao contrário de boa parte dos demais. Você propõe mencionar essa diferença antes de comparar os resultados, sem dizer que ela necessariamente explica tudo.", "Você propõe: “Nesta turma, quem revisou em grupo lembrou mais palavras”. A colega aceita a mudança, mas quer manter uma nota sobre o tamanho da amostra. Vocês deixam a descrição dos vinte participantes logo abaixo do título.", "Em uma entrevista simulada para a residência, a banca pergunta o que você aprendeu ao organizar oficinas para estudantes. Você já havia ensaiado uma resposta sobre o número de participantes e as horas de aula. Antes que comece, uma professora acrescenta: “Não quero apenas saber o que você fez. Conte um momento em que precisou mudar de ideia.”", "“Eu achava que repetir a explicação seria suficiente. Quando pedi a um aluno que explicasse com as próprias palavras, percebi onde estava a dúvida. Passei a reservar tempo para ouvir o raciocínio da turma.” A professora pergunta como você aplicaria essa experiência em uma equipe nova.", "“Uma colega observou que eu respondia antes de os alunos terminarem as perguntas. No início, achei que estava economizando tempo. Depois, combinei com ela que observaria uma segunda oficina e me daria um retorno.” A banca quer saber se essa segunda observação já aconteceu. Você explica que ela está marcada para a próxima semana.", "Oi, sou a Luana. A turma de português se encontra na sala quinze, não na cinquenta. Chegue às oito e meia para retirar o material. A aula começa às nove.", "A feira mudou de lugar. Desça no ponto depois da ponte e atravesse a rua. A entrada fica ao lado da farmácia. Não precisa voltar até a praça.", "Ontem, enquanto eu organizava as fichas, caiu a energia. Não perdi os dados, mas terminei tarde. Por isso, hoje vou chegar meia hora depois do combinado, às dez e meia.", "Eu ia fazer a oficina presencial porque fica perto de casa. Só que ela coincide com o plantão. Escolhi a turma virtual, embora custe um pouco mais. As aulas ficam gravadas.", "Foi na terça que comecei a sentir um incômodo no ombro direito. Na quinta ficou mais forte. Não lembro a hora exata. Ontem minha irmã me acompanhou, mas quem falou com a equipe fui eu.", "A entrevista foi antecipada de sexta para quarta. Embora o convite ainda mencione o auditório, a primeira etapa será por vídeo. Somente quem passar para a segunda fase deverá comparecer pessoalmente. O link chega na véspera."]];
let player,utter,voiceSeq=0
function stopSound(){
 document.querySelectorAll('[data-sound]').forEach(e=>e.textContent='Pausa');voiceSeq++;if(player){player.pause();player.onerror=null;player=null}
 window.speechSynthesis?.cancel();utter=null;window.FALA_SPEECH?.silence().catch(()=>{})
 document.querySelector('#soundStatus')?.remove()
}
function say(t,rate=1,onStart=null){
 stopSound()
 let id=voiceSeq,k=sounds.indexOf(t.trim()),note=document.createElement('div')
 note.id='soundStatus';note.setAttribute('role','status')
 document.body.append(note)
 function status(msg){note.textContent=msg+'  ';let b=document.createElement('button');b.textContent='Cerrar';b.onclick=stopSound;note.append(b)}
 function fallback(){
 if(id!==voiceSeq)return
 if(player){player.onerror=null;player.pause();player=null}
 let synth=window.speechSynthesis,fail=()=>{if(id===voiceSeq)status('Sin audio. Revisa la conexión o instala una voz de portugués de Brasil y vuelve a pulsar ▶.')}
 if(window.FALA_SPEECH){status('Voz sintética local · pt-BR');window.FALA_SPEECH.speak({text:t,rate}).catch(fail);return}if(!synth||!window.SpeechSynthesisUtterance)return fail()
 try{
 let parts=t.match(/[^.!?]+[.!?]*/g)||[t]
 function read(){
 if(id!==voiceSeq)return
 if(!parts.length){note.remove();return}
 let u=utter=new SpeechSynthesisUtterance(parts.shift().trim())
 let voice=synth.getVoices().find(v=>v.localService&&/^pt[-_]BR/i.test(v.lang))
 if(!voice)return fail();u.voice=voice
 u.lang=Courses.current.language.synthesis;u.rate=rate;u.onerror=fail;u.onend=read;synth.resume();synth.speak(u)
 }
 status('Voz del dispositivo · pt-BR');read()
 }catch{fail()}
 }
 if(k<0)return fallback()
 let a=player=new Audio();let failed=false
 function retry(){if(!failed&&player===a){failed=true;fallback()}}
 a.onerror=retry;a.onended=()=>{if(player===a){note.remove();player=null;document.querySelectorAll('[data-sound]').forEach(e=>e.textContent='Pausa')}}
 a.src='voz/'+k+'.mp3';a.playbackRate=rate;a.preservesPitch=true
 a.onplaying=()=>{if(player===a){onStart?.();onStart=null;a.playbackRate=rate;note.remove()}}
 setTimeout(()=>{if(player===a&&a.readyState<2)retry()},9500)
 setTimeout(()=>{if(player===a&&a.readyState<2)status('Cargando audio…')},650)
 try{a.play()?.catch(retry)}catch{retry()}
}
function pauseTrack(btn){
 if(!player||!player.src.endsWith('/voz/'+btn.dataset.sound+'.mp3'))return
 if(player.paused){player.play().catch(()=>say(sounds[+btn.dataset.sound]));btn.textContent='Pausa'}
 else{player.pause();btn.textContent='Seguir'}
}
function soundButtons(t){
 let k=sounds.indexOf(t)
 if(k<0)throw Error('Falta audio: '+t)
 return '<div class=playline><button class=cta onclick="say(sounds['+k+'])">▶ Escuchar</button><button onclick="say(sounds['+k+'],.76)">Lento</button><button data-sound="'+k+'" onclick="pauseTrack(this)">Pausa</button><button onclick="stopSound()">Detener</button></div>'
}
const firstFocus=[
['¿Qué esperan? ¿Qué dos lugares menciona Ana? ¿Con quién vive Cláudio?','Esperan el autobús. Ana es de Perú y vive en Lima. Cláudio es de Recife y vive con su tía y su perrito.','No traduzcas «soy de» siempre con de. Perú lleva artículo en portugués: de + o Peru → do Peru. Recife aquí va sin artículo: de Recife. Para decir dónde vives, cambia el verbo: moro em Lima.','De onde você é?|Onde você mora?|O que você estuda?','Contesta como Ana. Después, cambia de papel: eres de Recife, vives en Lima y estudias portugués. Pregunta a la otra persona de dónde es.'],
['¿Quién toma café y quién toma té?','La abuela toma café y el abuelo, té.','Avó termina con la boca más abierta. Para avô redondea más los labios. Ambas palabras llevan el acento en la última sílaba.','avó|avô|Um café, por favor.','Pide las dos bebidas y corrige al camarero cuando las intercambie.'],
['¿Qué rechaza y qué acepta al final?','Rechaza el café y acepta agua. También pide pan y jugo.','En pão, el aire sale también por la nariz. Haz una sola sílaba. Compara con pau, que no tiene nasalidad. En bom, evita añadir una m española al final.','pão|pau|Não, obrigado.','Rechaza una bebida, pide dos cosas y ofrece agua a tu acompañante.'],
['¿Quién trabaja en Lima y quién vive en Brasil?','La hermana trabaja en Lima. El hermano vive en Brasil con la hija de quien habla.','Minha contiene nh, parecido a ñ. Filha lleva lh: apoya la lengua en el paladar y deja salir aire por los lados. En chave, ch suena como sh.','Minha irmã trabalha em Lima.|Meu irmão mora no Brasil.|Onde está a chave?','Presenta a dos familiares y luego intercambia sus ciudades. Incluye minha y trabalha.'],
['¿Qué dos ciudades se confunden? ¿Cuál se confirma?','Lima y Lins. La respuesta es Lima.','Repetir pide otra vez el mensaje. Falar mais devagar cambia la velocidad. En medicina, la sílaba fuerte es ci.','Pode repetir a pergunta, por favor?|Pode falar mais devagar?|Você disse Lima ou Lins?','Interrumpe cortésmente, pide otra velocidad y confirma la ciudad equivocada antes de corregirla.'],
['Separa origen, residencia y lugar de trabajo del hermano.','Clara es de Recife, vive en São Paulo y su hermano trabaja en Lima.','Compara é de, mora em y trabalha em. Las tres formas dan datos distintos aunque las tres vayan seguidas de una ciudad.','De onde você é?|Onde você mora?|O que você estuda?','Contesta sin mirar. Cambia el lugar de residencia y devuelve dos preguntas.']]
const blockNames=['Escucha','Dictado','Frases','Conversación','Escritura','Cierre'],dur=[7,8,8,9,9,4]
function classData(i){
 let audio=i<6?openers[i]:week[i-6][2],u=Math.floor(i/6),d=i%6
 let lines=i<12?deck.slice(i*3,i*3+3).map(([e,p])=>[p.split(' ‧')[0],e]):course[u-2].slice(1)
 let focus=firstFocus[i],pool=lines.filter(x=>audio.includes(x[0]))
 let turns=focus?focus[3].split('|'):i<12?lines.map(x=>x[0]):lines.filter((_,j)=>j%2===0).map(x=>x[0])
 let drill=i===0?['Sou do Peru.','Moro em Lima.','Sou de Recife, mas moro em Lima.']:Array.from({length:3},(_,n)=>lines[(n+(i<12?0:d))%lines.length][0])
 let clues=i<12?lines:drill.map(t=>lines.find(x=>x[0]===t))
 return {audio,lines,turns,drill,clues,question:focus?.[0]|| (i<12?['Anota el apellido y sus letras.','Anota la extensión y cómo dicen el seis.','Anota edad y ciudad de residencia.','¿Qué parte del correo se corrige?','Compara el horario inicial y el nuevo.','Anota el día definitivo, la hora y la extensión.'][i-6]:['¿Qué quieren resolver? Identifica el primer dato y el desenlace.','¿Qué expresa cada intervención? Anota dos palabras clave.','¿Qué se pregunta y cómo se responde? Identifica un verbo.','¿Qué información pide cada turno? Prepara una respuesta por turno.','¿Qué datos incluirías en un mensaje para un compañero?','Reconstruye la escena: problema, pistas y solución.'][d]),key:focus?.[1]||(i<12?['Lima: ele, i, eme, a.','2607. Meia representa el seis al dictar números.','22 años. Vive en Lima, no en Recife.','Se sustituye lima por silva.','De martes a las ocho a jueves a las ocho y media de la mañana.','Miércoles a las nueve de la mañana. Extensión 562.'][i-6]:pool.map(x=>x[1]).join(' ')),rule:focus?.[2]||(i<12?week[i-6].slice(3,5).join(' '):course[u-2][0][1]),mission:focus?.[4]||(i<12?week[i-6][5]:course[u-2][0][2])}
}
function workshop(i,b){
 stopSound();release()
 let s=state[i],w=s.practice??={},data=classData(i),{audio,lines,turns,drill,clues,question,key,rule,mission}=data
 b=Number.isInteger(b)&&b>=0&&b<6?b:0
 w.page=b;save()
 let html='',inputs=[],flags=[],exact=[]
 function field(id,label,min=1,model=''){
 inputs.push([id,min]);if(model)exact.push([id,model])
 return '<div class=exercise><label for="in'+id+'">'+label+'</label><textarea id="in'+id+'" rows="'+(min>=8?4:2)+'" maxlength=1800 placeholder="Escribe aquí…"></textarea>'+(model?'<button id="btn'+id+'">Comparar</button><p role=status id="fb'+id+'"></p>':'')+'</div>'
 }
 function flag(id,t){flags.push(id);return '<label class=confirm><input id="in'+id+'" type=checkbox> '+t+'</label>'}
 let reveal=(label,t)=>'<details><summary>'+label+'</summary><p>'+t+'</p></details>'
 if(b===0)html='<p>Primera vuelta: escucha sin leer y ubica la escena. En la segunda, busca las pistas de la pregunta. En la tercera, pausa entre frases para comprobar tus notas.</p>'+soundButtons(audio)+field('gist',question+' Responde en español o portugués.',3)+field('ear','Escribe dos expresiones que reconociste.',2)+reveal('Leer la transcripción',audio)+reveal('Contrastar mis notas',key)+flag('contrast','Contrasté los datos y repetí la parte que más me costó.')
 if(b===1)html='<p>Escucha cada frase a velocidad normal. Escríbela de memoria, compara y vuelve a intentarlo despacio. Al final, repítela al ritmo original.</p>'+drill.map((t,n)=>'<h3>Frase '+(n+1)+'</h3>'+soundButtons(t)+field('d'+n,'¿Qué escuchaste?',1,t)).join('')+field('fix','Sin mirar, reconstruye la frase más difícil.',1)+flag('echo','Repetí las tres frases sin leer.')
 if(b===2)html='<h3>La clave de hoy</h3><p>'+rule+'</p><p>Primero dilo en voz alta y luego escríbelo. Compara el sentido, no solo las palabras: hay otras formas correctas.</p>'+clues.map(([pt,es],n)=>field('r'+n,es,1,pt)).join('')+field('change',i===0?'Di que eres de Recife, pero vives en Lima. Usa mas.':'Cambia un dato de una frase anterior y escribe la nueva versión.',3)+(i===0?reveal('Ver el contraste','Sou de Recife, mas moro em Lima. Mas sin i significa «pero». Mais significa «más».'):'')
 if(b===3)html='<h3>'+mission+'</h3><p>Primera ronda: escucha y repite. Segunda: responde a las preguntas o continúa cada frase como el otro personaje. Última: cambia un dato y haz la escena completa sin leer.</p>'+turns.map((t,n)=>'<h3>Turno '+(n+1)+'</h3>'+soundButtons(t)+reveal('Leer el turno',t)+(i>=12?reveal('Una respuesta posible',lines[n*2+1][0]):'')).join('')+(i===0?'<p>Si te preguntan <b>Como se escreve?</b>, deletrea tu nombre. Para Jose: jota, ó, esse, é. Prueba primero despacio y después sin pausas.</p>'+soundButtons('Como se escreve?')+soundButtons('Jota, ó, esse, é.'):'')+recorder+'<p>Haz dos tomas de 30 a 60 segundos. Escucha la primera y mejora una pausa o sonido en la segunda. Sin micrófono, ensaya en voz alta. Descarga la toma antes de cambiar de bloque.</p>'+field('voice','¿Qué frase mejoraste al repetir la escena?',2)+flag('said','Hice las dos versiones sin leer la última. La valoración es propia.')
 if(b===4)html='<p>'+ (i===0?'Escribe un mensaje para una compañera brasileña: saluda, presenta tu nombre, distingue origen y residencia, cuenta qué estudias y hazle una pregunta.':tasks[i])+'</p>'+field('draft','Primer borrador · escribe sin consultar el modelo.',i<12?4:6)+reveal('Revisar con una referencia',i===0?'Oi! Meu nome é Ana. Sou do Peru, mas moro em Recife. Estudo medicina. E você, onde mora?':models[i])+'<p>'+(i===0?'Comprueba do Peru, em + ciudad y la pregunta final. Ahora cambia tu ciudad o tu carrera.':'Comprueba el verbo y los datos. Mejora una expresión y añade una pregunta relacionada en portugués.')+'</p>'+field('final','Versión revisada · '+(i===0?'12':i<12?'6':'8')+' palabras como mínimo.',i===0?12:i<12?6:8)+flag('revision','Leí la versión revisada en voz alta y comprobé el sentido.')
 if(b===5)html='<div id=test>'+quiz[i].map(([q,opts,r,e],j)=>'<div class=exercise><b>'+q+'</b>'+opts.split('|').map((o,k)=>'<label><input type=radio name=q'+j+' '+(s.a[j]===k?'checked':'')+' onchange="answer('+i+','+j+','+k+')"> '+o+'</label>').join('')+(s.checked?'<p class=result>'+(s.a[j]===r?'Correcto. ':'Revisa: ')+e+'</p>':'')+'</div>').join('')+'</div><button class=cta onclick="check('+i+')">Comprobar respuestas</button>'+field('exit','Último reto: escribe de memoria una frase que mañana quieras poder decir sin ayuda.',3)+reveal('Si acabaste antes de los 45 minutos',i===0?'Imagina que llegas a una clase en São Paulo. Representa ambos papeles: saluda, pregunta el nombre, confunde la ciudad y corrígela. Repite sin usar el mismo saludo.':'Repite la misión invirtiendo los papeles. Después escribe tres líneas de memoria, revisa con el audio y repite sin mirar.')
 if(b===2&&i>0){
 let prev=classData(Math.max(0,i-[1,3,7,14][i%4])).clues[i%3]
 html+='<h3>Recupera una frase anterior</h3>'+field('old',prev[1],1,prev[0])
 }
 if(i===0&&b===2)html+='<h3>Corrige el portuñol</h3>'+field('port','Un compañero dice «Soy de Perú y vivo en Lima». Usa sou y moro para decirlo en portugués.',4,'Sou do Peru e moro em Lima.')+reveal('¿Por qué cambia?','Soy → sou. La conjunción y se escribe e. Para hablar del lugar donde resides, moro em es muy frecuente; vivo em también es válido.')
 if(i===0&&b===3)html+='<h3>Un cambio inesperado</h3>'+field('repair','Tu compañera entendió que eres de Lima y vives en Recife. Corrígela: eres de Recife y vives en Lima.',5)+reveal('Una respuesta posible','Na verdade, sou de Recife, mas moro em Lima. Na verdade introduce una aclaración.')
 let wrap=document.querySelector('#work')
 wrap.innerHTML='<div class=steps>'+blockNames.map((x,n)=>'<button aria-pressed="'+(b===n)+'" onclick="workshop('+i+','+n+')">'+(w['ok'+n]?'✓ ':n+1+'. ')+x+'</button>').join('')+'</div><article><strong>Día '+(i+1)+' · '+dur[b]+' min sugeridos</strong><h2>'+blockNames[b]+'</h2>'+html+'<p role=status id=notice></p><button class=cta id=advance>'+(b===5?'Terminar lección':'Continuar a '+blockNames[b+1])+' →</button></article>'
 let el=id=>document.getElementById('in'+id)
 function change(){w['ok'+b]=false;save()}
 for(let [id] of inputs){
 let e=el(id);e.value=typeof w[id]==='string'?w[id]:id==='final'?s.txt:''
 e.oninput=()=>{w[id]=e.value;if(id==='final')s.txt=e.value;w['tested'+id]=false;let f=document.getElementById('fb'+id);if(f)f.textContent='';change()}
 }
 for(let id of flags){let e=el(id);e.checked=w[id]===true;e.onchange=()=>{w[id]=e.checked;change()}}
 for(let [id,model] of exact){
 let compare=(event)=>{let a=norm(el(id).value),z=norm(model),f=document.getElementById('fb'+id)
 if(!a){f.textContent='Escribe tu intento antes de comparar.';return}
 let p=z.split(' ').findIndex((x,j)=>x!==a.split(' ')[j])
 f.textContent=a===z?'Coincide con el modelo.':(bare(a)===bare(z)?'Revisa las tildes. ':b===1?(p<0?'Hay palabras de más. ':'Primera diferencia: palabra '+(p+1)+'. '):'Compara tu versión con esta opción: ')+model
 w['tested'+id]=true;save();if(activeStudy?.r.i===i&&activeStudy.r.b===b&&event?.type==='click')studyAnswer(id,a===z)}
 document.getElementById('btn'+id).onclick=compare;if(w['tested'+id])compare()
 }
 document.getElementById('advance').onclick=()=>{
 let warn=(msg,e)=>{document.getElementById('notice').textContent=msg;if(e){e.focus();e.setAttribute('placeholder',msg)}}
 for(let [id,min] of inputs)if((norm(el(id).value).match(/[\p{L}\p{N}]+/gu)||[]).length<min)return warn('Completa este campo con al menos '+min+' palabra(s).',el(id))
 for(let [id] of exact)if(!w['tested'+id])return warn('Compara todos tus intentos antes de avanzar.',document.getElementById('btn'+id))
 if(b===4&&norm(el('draft').value)===norm(el('final').value))return warn('Introduce un cambio en la versión revisada.',el('final'))
 if(flags.some(id=>!w[id]))return warn('Falta confirmar la práctica de este bloque.')
 if(b===5&&!s.checked)return warn('Comprueba el cuestionario antes de terminar.')
 if(studyOffer(i,b))return
 w['ok'+b]=true;save();studyFinish(i,b)
 if(b===5){let missing=blockNames.findIndex((_,n)=>!w['ok'+n]);if(missing>=0)return warn('Te falta completar: '+blockNames[missing]+'. Ábrelo arriba y pulsa Continuar.');finish(i)}
 else workshop(i,b+1)
 }
 studyEnter(i,b)
 wrap.scrollIntoView({block:'start'})
}

let capture,stream,timer,token=0,url
function release(){Academy.leave();Lab.leave();window.FALA_VOICE.clearPlayers();
 advancedStop();languagePause();recallPause();oralPause();token++;clearInterval(timer)
 if(capture?.state==='recording')capture.stop()
 stream?.getTracks().forEach(t=>t.stop());stream=null
 if(url)URL.revokeObjectURL(url);url=null
}
async function record(){
 if(SpeechLab.busy())Lab.cancelSpeech()
 let b=document.querySelector('#rec'),msg=document.querySelector('#status')
 if(capture?.state==='recording'){capture.stop();return}
 let id=++token;b.disabled=true;msg.textContent='Esperando permiso…'
 const archive=document.getElementById('archiveTake')?.checked!==false
 const study=activeStudy?.r,head=document.querySelector('#app h1')?.textContent||document.querySelector('#app header strong')?.textContent||'Práctica oral'
 const context=study?'Día '+(study.i+1)+' · '+blockNames[study.b]:head
 const group=Lab.group()||Academy.voiceGroup()||(study?'lesson:'+study.i+':'+study.b:head+' · '+(document.querySelector('#app h2')?.textContent||''))
 try{
 if(!window.MediaRecorder||!navigator.mediaDevices?.getUserMedia)throw Error()
 let st=await navigator.mediaDevices.getUserMedia({audio:true})
 if(id!==token||document.hidden){st.getTracks().forEach(t=>t.stop());b.disabled=false;msg.textContent='Grabación cancelada.';return}
 stream=st;const rec=new MediaRecorder(st);capture=rec;let chunks=[],start=Date.now(),end=null
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 rec.onstop=async()=>{
 st.getTracks().forEach(t=>t.stop());const interrupted=id!==token
 if(!interrupted){clearInterval(timer);b.disabled=false;b.textContent='Grabar otra vez'}
 if(!chunks.length){if(!interrupted)msg.textContent='No se captó audio.';return}
 const type=chunks[0].type||rec.mimeType,blob=new Blob(chunks,{type})
 const details={context,group,durationMs:Math.min(120000,Math.max(0,(end||Date.now())-start)),interrupted}
 const take=window.FALA_VOICE.createTake(blob,details)
 if(!interrupted){
 Lab.recorded(details.durationMs)
 if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob)
 const audio=document.querySelector('#take');audio.src=url;audio.hidden=false
 const download=document.querySelector('#download');download.href=url;download.download='FALA-'+Date.now()+(/mp4/.test(type)?'.m4a':/ogg/.test(type)?'.ogg':'.webm');download.hidden=false
 download.onclick=async e=>{e.preventDefault();try{const result=await window.FALA_VOICE.exportAudio(take);if(id===token)msg.textContent=result.saved===true?'Audio guardado.':result.saved===false?'Guardado cancelado.':'Comprueba el archivo en el destino elegido.'}catch(err){if(id===token)msg.textContent=err.message||'No se pudo guardar el audio.'}}
 msg.textContent=archive?'Guardando en el historial…':'Toma temporal. Escucha y guarda el audio si deseas conservarlo.'
 }
 if(archive){try{await window.FALA_VOICE.save(blob,details);if(id===token)msg.textContent='Toma guardada en tu historial. Escúchala y compárala con el modelo.'}catch(e){if(id===token)msg.textContent='No se guardó en el historial: '+e.message+' Puedes intentar guardar el audio ahora.'}}
 }
 rec.onerror=()=>{if(id===token)msg.textContent='La grabación se interrumpió.'}
 document.querySelectorAll('#app audio').forEach(a=>a.pause());stopSound();rec.start();b.disabled=false;b.textContent='Detener';msg.textContent='Grabando…'
 timer=setInterval(()=>{let sec=Math.floor((Date.now()-start)/1000);msg.textContent='Grabando · '+sec+' s';if(sec>=90&&rec.state==='recording'){end=Date.now();rec.stop()}},500)
 }catch{stream?.getTracks().forEach(t=>t.stop());b.disabled=false;msg.textContent='No se pudo abrir el micrófono. Revisa los permisos o utiliza la grabadora de tu teléfono.'}
}
window.addEventListener?.('pagehide',()=>{stopSound();release()});window.addEventListener?.('afterprint',()=>document.querySelector('#paper')?.remove())
const recorder='<article><h3>Tu voz</h3><p>Máximo 90 segundos. No se envía audio a ningún servidor. <label><input id=archiveTake type=checkbox checked> Guardar en mi historial local</label></p><button id=rec class=cta onclick="record()">Grabar</button> <small id=status role=status></small><audio id=take hidden controls></audio><a hidden id=download>Guardar audio</a> <button onclick="voiceHistoryHome()">Mi historial de voz</button></article>'
const pairs=[['avó','avô','Escucha la apertura de la última vocal.'],['pão','pau','¿Hay nasalidad?'],['caro','carro','Compara la erre suave con la fuerte.'],['casa','caça','Escucha la vibración de la consonante central.'],['mala','malha','Distingue la ele de la lateral palatal.'],['canto','cato','Fíjate en la primera vocal.']]
let target=0
function dictation(i,seq=0){
 let slot=document.querySelector('#dict')
 let pool=i<12?deck.slice(i*3,i*3+3).map(x=>x[1].split(' ‧')[0]):course[Math.floor(i/6)-2].slice(1).map(x=>x[0])
 let phrase=pool[(i%6+seq)%pool.length]
 slot.innerHTML='<strong>Dictado · '+(seq+1)+' / '+pool.length+'</strong><p>Escucha y escribe sin mirar el texto. No se puntúan mayúsculas ni signos de puntuación.</p><button class=cta>▶ Escuchar</button> <button>Más lento</button><p id=voiceNote></p><textarea aria-label="Dictado" rows=2 placeholder="Escribe lo que oyes…"></textarea><button class=cta>Verificar dictado</button> <button>Ver frase</button><p role=status></p><button>Siguiente frase →</button>'
 let [a,b,c,d,e]=slot.querySelectorAll('button'),box=slot.querySelector('textarea'),note=slot.querySelector('[role=status]')
 a.onclick=()=>say(phrase);b.onclick=()=>say(phrase,.72);d.onclick=()=>note.textContent=phrase
 c.onclick=()=>{
 let actual=norm(box.value),expected=norm(phrase)
 if(!actual){note.textContent='Escribe tu intento antes de comprobar.';return}
 let index=expected.split(' ').findIndex((x,n)=>actual.split(' ')[n]!==x)
 note.textContent=actual===expected?'¡Correcto! '+phrase:bare(actual)===bare(expected)?'Revisa los acentos o la cedilla: '+phrase:index<0?'Comprueba si añadiste palabras al final.':'Revisa a partir de la palabra '+(index+1)+'. Escucha de nuevo o consulta la frase.'
 }
 e.onclick=()=>{stopSound();dictation(i,(seq+1)%pool.length)}
}
function norm(t){return t.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function bare(t){return t.normalize('NFD').replace(/\p{M}/gu,'')}

function lab(n=0){
 release();stopSound()
 target=Math.random()<.5?0:1
 let pair=pairs[n%pairs.length]
 A.innerHTML='<h1>Laboratorio de voz</h1>'+pick('lab',n,units)+'<article><strong>Modelo · audio pt-BR</strong><h2 lang=pt-BR>'+deck[n<2?n*18:36+(n-2)*6][1]+'</h2><button class=cta onclick="say(this.previousElementSibling.textContent)">▶ Normal</button> <button onclick="say(this.previousElementSibling.previousElementSibling.textContent,.72)">Más lento</button><p id=voiceNote></p></article>'+recorder+'<article><h3>¿Qué palabra escuchaste?</h3><p>'+pair[2]+'</p><button class=cta onclick="say(pairs['+n%6+'][target])">▶ Escuchar</button><div class=grades>'+pair.slice(0,2).map((w,j)=>'<button onclick="document.querySelector(\'#verdict\').textContent=target==='+j+'?\'Correcto.\':\'Escucha de nuevo.\'">'+w+'</button>').join('')+'</div><p id=verdict role=status></p><button onclick="lab('+((n+1)%26)+')">Cambiar de ejercicio (descarta la toma) →</button></article>';scrollTo(0,0)
}
function sim(n=0){
 release();stopSound()
 const [[name,rule,mission],...lines]=course[n]
 A.innerHTML='<h1>Simulador</h1>'+pick('sim',n,course.map(c=>c[0][0]))+'<article><strong>Semana '+(n+3)+' · Escena ficticia</strong><h2>'+name+'</h2><p>'+mission+'</p><small>Responde en voz alta. Despliega la referencia después de hablar. El diálogo tiene un guion fijo, no califica tu voz. Usa solo datos inventados.</small><p id=voiceNote></p></article>'+recorder+'<div id=turns></div>'
 let turn=0
 function more(){
 let j=turn,el=document.createElement('article')
 el.innerHTML='<strong>Turno '+(1+j/2)+' de 3</strong><h3>'+lines[j][0]+'</h3><button class=cta>▶ Escuchar</button><details><summary>Comparar con una respuesta</summary><p>'+lines[j+1][0]+'</p><small>'+lines[j+1][1]+'</small></details><button class=row>'+(j===4?'Ver clave de la escena':'Siguiente turno →')+'</button>'
 el.querySelector('.cta').onclick=()=>say(lines[j][0])
 el.querySelector('.row').onclick=e=>{e.target.remove();turn+=2;if(turn===6){el.insertAdjacentHTML('beforeend','<p>'+rule+'</p><button onclick="go(1,'+(12+n*6+5)+')">Ir a evaluación →</button>')}else more()}
 document.querySelector('#turns').append(el);if(j)el.scrollIntoView()
 }
 more();scrollTo(0,0)
}
function route(){
 A.innerHTML='<h1>Ruta de seis meses</h1><p>26 semanas · 6 sesiones de 45 minutos por semana. Elige una misión sin desbloqueos previos.</p><button class=cta onclick="printCourse()">Cuaderno imprimible · semanas 3–26</button> <button onclick="csv()">Exportar tarjetas CSV</button>'+units.map((name,n)=>'<article><strong>Semana '+(n+1)+' · '+[0,1,2,3,4,5].filter(j=>done(n*6+j)).length+'/6</strong><h3>'+name+'</h3><p>'+(n<2?tasks[n*6+5]:course[n-2][0][2])+'</p><button class=cta onclick="go(1,'+n*6+')">Estudiar</button> '+(n>=2?'<button onclick="go(6,'+(n-2)+')">Simular</button>':'')+' <button onclick="go(5,'+n+')">Audio</button></article>').join('')
}
function printCourse(){
 let area=document.createElement('section');area.id='paper'
 area.innerHTML=course.map(([[name,rule,mission],...lines],n)=>'<section><strong>FALA / Semana '+(n+3)+'</strong><h2>'+name+'</h2><p>'+rule+'</p>'+lines.map(([p,e],j)=>'<p><b>'+(j%2?'B':'A')+': '+p+'</b><br>'+e+'</p>').join('')+'<h3>Misión</h3><p>'+mission+'</p><p>1. Escribe tu respuesta sin consultar el diálogo.</p><hr><hr><p>2. Cambia un dato y redacta otra versión.</p><hr><hr><p>3. Evalúa de 0 a 2: comprensión ___ precisión ___ claridad ___ reacción ___</p></section>').join('')
 document.querySelector('#paper')?.remove();document.body.append(area);window.print()
}
function csv(){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+deck.map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='FALA-tarjetas.csv';a.click()
}

const transfers=[["Oi, aqui é o Paulo. Moro em Santos, mas sou de Manaus.", "¿De dónde es Paulo?", "Manaus", "Santos", "Lima", "Sou de indica origen."], ["A aula de sexta passou para terça às seis da tarde.", "¿Qué dato anotas en la agenda?", "Martes 18:00", "Viernes 18:00", "Martes 06:00", "Passou para indica la nueva fecha."], ["Os residentes estão no térreo. A supervisora está no terceiro andar.", "¿Dónde está la supervisora?", "Tercer piso", "Planta baja", "Segundo piso", "Terceiro es tercero; térreo es planta baja."], ["Tenho uma reunião à uma. Só posso receber você meia hora depois.", "¿A qué hora puedes acudir?", "13:30", "13:00", "14:00", "À uma más media hora."], ["De segunda a sexta, a Laura vai de bicicleta, exceto quando chove. Hoje é terça e está chovendo. Ela vai de metrô.", "¿Cómo viaja hoy?", "En metro", "En bicicleta", "A pie", "Exceto introduce una excepción."], ["A água já está no preço do quarto. A internet e o gás ficam por sua conta.", "¿Qué incluye el alquiler?", "Agua", "Gas", "Internet", "Por sua conta significa que lo pagas tú."], ["Não tem mais café. Sobrou chá por quatro reais e suco por seis. Vou levar dois chás.", "¿Cuánto pagará?", "Ocho reales", "Seis reales", "Diez reales", "Dois chás a cuatro cada uno."], ["Passe pelo banco e vire à esquerda depois da ponte. A escola fica à direita.", "¿Cuándo debes girar?", "Después del puente", "Antes del banco", "Antes del puente", "Depois da ponte indica el punto de giro."], ["Ontem fiz a inscrição, paguei a taxa e só depois recebi a confirmação.", "¿Qué ocurrió justo antes de la confirmación?", "Pagó la tasa", "Recibió un reembolso", "Se inscribió", "La inscripción fue anterior al pago."], ["Eu dormia quando o telefone tocou. Era a minha irmã.", "¿Qué interrumpió el sueño?", "Una llamada", "Un despertador", "Una visita", "Dormia describe el fondo y tocou el suceso."], ["Íamos sair na quinta, mas só vamos conseguir viajar dois dias depois.", "¿Cuándo viajarán?", "Sábado", "Jueves", "Domingo", "Dos días después del jueves."], ["O elevador parou. Por isso subimos pela escada, mas chegamos a tempo.", "¿Qué resultado se confirma?", "Llegaron a tiempo", "Perdieron la cita", "Repararon el ascensor", "Mas contrasta el problema con el desenlace."], ["O plantão continua na sexta. Mudou só o local: agora é no bloco B.", "¿Qué se modificó?", "El edificio", "El día", "El turno completo", "Só o local limita el cambio al lugar."], ["O pedido foi recebido. Falta anexar o comprovante para emitir o documento.", "¿Qué acción falta?", "Adjuntar el comprobante", "Rellenar otra solicitud", "Recoger el documento", "Falta anexar señala la tarea pendiente."], ["Escolhi o curso pela localização, mas estudo para trabalhar no exterior.", "¿Por qué eligió ese curso concreto?", "Por la ubicación", "Por el precio", "Por sus profesores", "Pela localização explica la elección; para expresa la meta."], ["O curso da manhã é mais curto, mas custa o mesmo que o da noite.", "¿Qué diferencia hay?", "Duración", "Precio", "Idioma", "Custa o mesmo significa que el precio es igual."], ["Tô na fila. Dá pra guardar meu lugar?", "¿Qué pide en un registro más formal?", "Poderia reservar meu lugar?", "Poderia cancelar minha inscrição?", "Poderia informar o preço?", "Guardar meu lugar es conservar el sitio."], ["Não é na mão. É aqui, no pulso direito.", "¿Qué zona menciona finalmente?", "Muñeca derecha", "Mano derecha", "Muñeca izquierda", "Pulso aquí alude a la muñeca."], ["Começou na sexta, passou no sábado e voltou hoje de manhã.", "¿Qué pasó el sábado?", "Se le pasó", "Empezó", "Volvió por la mañana", "Passou indica que cedió."], ["Não sei explicar bem. É como se eu estivesse flutuando.", "¿Cómo aclaras sin sugerir una interpretación?", "O que quer dizer com flutuando?", "É dor, certo?", "Então tudo gira, não é?", "La primera pide que precise su propia expresión."], ["A pessoa negou febre. Não perguntamos sobre o sono.", "¿Qué debe quedar como desconocido?", "Calidad del sueño", "Si negó fiebre", "Si se preguntó por el sueño", "No preguntar no equivale a una negación."], ["Peraí, tô do lado de fora. Já já eu entro.", "¿Dónde se encuentra ahora?", "Afuera", "En el salón", "En otra ciudad", "Do lado de fora significa fuera."], ["O texto descreve um grupo de oito voluntários. Não houve grupo de comparação.", "¿Qué limitación aparece explícitamente?", "Falta de grupo comparativo", "No hubo participantes", "Faltó describir la muestra", "Não houve equivale a no hubo."], ["Ainda não coordenei uma equipe, mas já ajudei a organizar três oficinas.", "¿Qué experiencia puede afirmar?", "Ayudó con tres talleres", "Dirigió tres equipos", "No participó en talleres", "Ajudei no equivale a coordinei."], ["As inscrições terminam hoje, mas o pagamento pode ser feito até segunda.", "¿Qué vence hoy?", "Inscripción", "Pago", "Entrega de diplomas", "Hay dos plazos distintos."], ["Se a vaga de manhã não estiver disponível, aceito a da tarde, desde que seja presencial.", "¿Qué condición debe cumplir la alternativa?", "Ser presencial", "Ser virtual", "Ser por la mañana", "Desde que aquí introduce una condición."]]
transfers.forEach(([scene,q,a,b,c,e],n)=>{
let opts=[b,c],key=(n*7+1)%3;opts.splice(key,0,a)
quiz[n*6+5].push(['Caso nuevo · '+scene+' / '+q,opts.join('|'),key,a+'. '+e])
})
nav.push('Gramática');paths.push(paths[7]);const guides=[["Identidad y procedencia", "Con eu se dice sou, con você se dice é. Para el origen combina de con el artículo del lugar: de + o = do. Las ciudades como Lima no llevan artículo. Para la residencia usa morar em.", "No copies «soy de Perú» palabra por palabra: el portugués usa o Peru.", "Eu [sou] de Lima.", "Você [é] do Brasil?", "Moro [no] Peru."], ["Preguntar por datos", "Qual selecciona un dato; como pregunta por la manera de hacer algo. Quantos concuerda con anos y quantas con horas. En preguntas directas basta el signo de cierre.", "En portugués no se dice «cuál es tu edad» con quantos delante de idade; usa qual o pregunta por años.", "[Qual] é o seu nome?", "[Quantos] anos você tem?", "[Como] se escreve?"], ["Unir preposición y artículo", "Em + o, a, os, as produce no, na, nos, nas. Con de se forma do, da, dos, das. Usa em para ubicar y de para indicar procedencia o pertenencia.", "En «no hospital», la palabra «no» no niega nada. No estoy en el hospital se dice Não estou no hospital.", "O livro está [na] sala.", "São os nomes [dos] alunos.", "Estamos [nos] corredores."], ["Dar la hora", "Para decir la hora, ser concuerda con las horas: é uma, são três. Para situar una actividad en el tiempo, combina a con el artículo: à uma, às três. Para el mediodía se usa ao meio-dia.", "Media hora es meia hora. Por eso al decir las doce y media se usa meio-dia e meia.", "[São] duas horas.", "A aula começa [às] oito.", "Chego [à] uma."], ["Hábitos y personas", "En presente regular la primera persona suele terminar en o. Você usa la misma forma que ele y ela: trabalha, come, abre. Nós añade mos. Vou y faço son formas irregulares de ir y fazer.", "A gente equivale a nosotros en sentido, pero requiere singular: a gente trabalha.", "Eu [faço] café. (fazer)", "A gente [estuda] cedo. (estudar)", "Nós [vamos] a pé. (ir)"], ["Existencia y ubicación", "Há introduce algo que existe y no cambia con el plural. Ficar localiza algo conocido y sí concuerda. Compara Há duas vagas y As vagas ficam no centro. En conversación se oye tem por há.", "En escritura formal de existencia evita pluralizar haver: há quartos.", "[Há] três quartos. (haver)", "Os quartos [ficam] no térreo. (ficar)", "Onde [fica] a cozinha? (ficar)"], ["Pedir con cortesía", "Quero es directo. Queria suaviza la petición aunque el pedido sea actual. Poder distingue permiso propio, posso, de solicitud al otro, pode. Para señalar el artículo usa um, uma, dois, duas.", "No traduzcas «puedo» por pode si tú pides permiso.", "[Posso] pagar agora? (eu, poder)", "Você [pode] trazer água? (poder)", "Queria [duas] águas. (2)"], ["Dar indicaciones", "Para orientar a você usamos formas como vire, siga, atravesse y desça. Para prohibir, antepón não. La preposición até marca el límite; depois de da la referencia posterior.", "A la izquierda se escribe à esquerda; no omitas la contracción.", "[Vire] à direita. (virar)", "Não [desça] aqui. (descer)", "[Siga] até a praça. (seguir)"], ["Acciones terminadas", "Pasado puntual con eu: estudar cambia a estudei, comer a comi y sair a saí. Para você aparecen estudou, comeu y saiu. Fui puede indicar desplazamiento o identidad: fui ao curso frente a fui monitor.", "Fiz y tive no siguen el patrón regular: memorízalos dentro de frases.", "Ontem eu [fiz] o registro. (fazer)", "Você [chegou] cedo. (chegar)", "Eu [tive] tempo. (ter)"], ["Fondo y acontecimiento", "En una historia, el imperfecto muestra una acción en curso o repetida. El perfecto sitúa un hecho delimitado. Compara lia cuando algo ocurrió y li cuando terminé la lectura.", "Era describe una situación; foi puede presentar un periodo ya cerrado. La elección depende de cómo se cuenta.", "Eu [morava] lá naquela época. (morar, imperfecto)", "Eu lia quando ela [ligou]. (ligar, puntual)", "Antes nós [éramos] vizinhos. (ser)"], ["Planes e intención", "Conjuga ir y deja el segundo verbo en infinitivo: eu vou sair, nós vamos sair. Para negar, coloca não antes del verbo conjugado. Para futuro relativo usa daqui a + duración.", "La a de «voy a viajar» desaparece: vou viajar. Sí aparece en vou à escola porque sigue un destino.", "Ela [vai] estudar. (ir)", "Nós vamos [viajar] cedo. (viajar)", "Volto daqui [a] dois dias."], ["Causas y consecuencias", "Por que abre la pregunta por la razón. Porque introduce la respuesta. Al final de una pregunta separada usa por quê. Como sustantivo con artículo se escribe o porquê.", "Para explicar una consecuencia, no inviertas causa y efecto: Choveu, por isso fiquei em casa.", "[Por que] você saiu? (motivo)", "Saí [porque] estava tarde. (causa)", "Você saiu por [quê]?"], ["Cambios de agenda", "Passou de X para Y destaca el cambio. Continua em X marca estabilidad. Só restringe la información: mudou só a sala. Usa então al confirmar una conclusión y por isso para indicar consecuencia.", "De sexta para sábado termina el sábado, no el viernes.", "Mudou de terça [para] quinta.", "A reunião [continua] aqui. (continuar)", "[Só] a sala mudou. (solo)"], ["Pedir un documento", "Preciso de + sustantivo expresa necesidad: preciso de uma declaração. Ante infinitivo, en Brasil es habitual preciso preencher. Poderia suaviza la petición; seguido de otro verbo exige infinitivo.", "No confundas precisar de con pedir: peço uma declaração, sin de.", "Preciso [de] ajuda.", "Poderia [enviar] o arquivo? (enviar)", "Eu [peço] uma cópia. (pedir)"], ["Motivo y finalidad", "Por introduce el motivo y para señala la meta o el destinatario. Con artículo: por + o = pelo; por + a = pela. Gostar conserva de incluso si el complemento es otro verbo.", "Me gusta estudiar se construye desde quien disfruta: eu gosto de estudar.", "Gosto [de] ler.", "Escolhi o curso [pela] qualidade. (por + a)", "Estudo [para] aprender. (finalidad)"], ["Comparaciones", "Mais y menos modifican un adjetivo. La segunda parte usa que o do que. En igualdad, tão combina con adjetivo y quanto introduce el segundo término. Para cantidades se usa tanto y sus variantes.", "Mejor es melhor y peor es pior. No necesitas añadir mais.", "É [tão] útil quanto o outro.", "Esse curso é [melhor]. (mejor)", "Tenho [tantas] aulas quanto você. (igual cantidad)"], ["Elegir el registro", "En mensajes informales escucharás tô, tá y pra. En un correo académico recupera estou, está y para. Al cambiar a gente por nós, ajusta el verbo: a gente pediu pasa a nós pedimos.", "Cambiar solo el pronombre deja la concordancia incompleta.", "Eu [estou] na fila. (tô, formal)", "Nós [vamos] amanhã. (ir)", "Enviei [para] a secretaria. (pra, formal)"], ["Describir molestias", "En dói o ombro, el hombro es sujeto. Con dos partes, doem os ombros. Otra forma es estar com dor em + artículo: no braço, na mão. El lado se expresa con un adjetivo que concuerda.", "Con mano se usa femenino: a mão esquerda. No conviertas una localización en una conclusión clínica.", "Os pés [doem]. (doer)", "Dói [na] perna. (em + a)", "A mão [direita]. (derecha)"], ["Tiempo transcurrido", "Desde se combina con un punto inicial: desde segunda. Para una duración hasta ahora utiliza há o faz en singular. Para futuro, elige daqui a. La expresión vai e volta no dice cuánto dura cada episodio.", "No escribas há três dias atrás en una tarea formal: basta há três dias.", "Começou [há] dois dias. (haver)", "[Faz] três meses. (fazer)", "Sinto isso [desde] ontem."], ["Preguntar sin sugerir", "O que pregunta por un hecho. Como invita a describirlo. Quando sitúa el episodio y com que frequência pide periodicidad. Para aclarar, cita la expresión original y pregunta por su sentido.", "No presupongas una respuesta: prefiere Como descreveria isso? si aún no sabes qué siente la persona.", "[Quando] começou? (en qué momento)", "Com que [frequência] acontece? (periodicidad)", "O que quer [dizer] com isso? (decir)"], ["Discurso referido", "En primera persona: estou cansada. En el informe: ela relata que está cansada. Ajusta pronombres y verbos al nuevo hablante. Una negación explícita no equivale a un dato ausente.", "Si nadie preguntó por el sueño, escribe sono não informado, no nega alterações do sono.", "Ela relata que [está] cansada. (estar)", "Ele [negou] febre. (negar, pasado puntual)", "As datas não foram [informadas]. (informar)"], ["Entender variantes", "Cadê equivale a onde está o a onde estão. Si lo conviertes a registro neutral, recupera la concordancia. Peraí puede reformularse como espere um pouco. Já já significa en breve.", "Cadê no se combina con otro está: Cadê o livro? ya pregunta dónde está.", "Onde [estão] vocês? (estar)", "Nós [estamos] aqui. (estar)", "[Espere] um pouco. (esperar, você)"], ["Límites de una conclusión", "Porém introduce una objeción; portanto deriva una consecuencia. Embora plantea una concesión y suele exigir subjuntivo: embora seja pequeno. Elige sugiere si no hay base para decir demuestra.", "Una diferencia entre grupos no expresa por sí sola su causa. Conserva los matices del texto.", "Embora [seja] breve, o texto é claro. (ser)", "O artigo [sugere] uma relação. (sugerir)", "A amostra é pequena; [portanto], há limites. (por tanto)"], ["Intereses profesionales", "Gostaria de + infinitivo formula una aspiración. Pretendo + infinitivo comunica intención. Para narrar una experiencia concreta emplea el perfecto y para lo que sabes hacer ahora, el presente.", "Pretender en este contexto significa tener intención. Para fingir se emplea fingir.", "Gostaria [de] participar.", "Eu [pretendo] estudar. (pretender)", "Eu [organizei] oficinas. (organizar, pasado puntual)"], ["Plazos y avisos", "Até marca el final de un plazo. A partir de marca el inicio. Para informar una obligación, precisar + infinitivo. Al transmitir un aviso, cambia amanhã por la fecha explícita si el lector lo recibirá otro día.", "Prazo es plazo. Lugar se dice local en muchos avisos; no necesariamente significa un comercio.", "Confirme [até] sexta. (límite)", "A partir [de] amanhã.", "Nós [precisamos] confirmar. (precisar, presente)"], ["Condiciones posibles", "Se + futuro de subjuntivo plantea una condición abierta: se houver tempo, vou estudar. Parte de la tercera persona plural del perfecto y retira am: tiveram → tiver, fizeram → fizer, puderam → puder.", "Se eu tiver tempo se refiere a una posibilidad futura. Se eu tivesse tempo presenta una hipótesis más distante.", "Se eu [tiver] tempo, vou ligar. (ter)", "Quando ela [puder], vai responder. (poder)", "Se nós [fizermos] isso, vamos aprender. (fazer)"]]
let grammar={}
const validG=g=>g&&typeof g==='object'&&!Array.isArray(g)&&Object.entries(g).every(([k,v])=>Number.isInteger(+k)&&String(+k)===k&&+k>=0&&+k<78&&['ok','review'].includes(v))
try{let g=JSON.parse(falaStorage.getItem('falaG'));if(validG(g))grammar=g}catch{}
const misses=()=>Object.keys(grammar).filter(k=>grammar[k]==='review').map(Number)
function gmenu(){
 let wrong=misses(),passed=Object.values(grammar).filter(x=>x==='ok').length
 A.innerHTML='<header><strong>Gramática</strong><small>'+passed+' / 78 resueltos</small></header><h1>Guía de consulta</h1><p>Busca una regla, un ejemplo o una palabra en español o portugués.</p><input type=search id=find placeholder="Ej.: pronombres, desde, eu, tiver…" aria-label="Buscar en las guías">'+(wrong.length?'<button class=cta onclick="guide('+Math.floor(wrong[0]/3)+',true)">Repasar errores ('+wrong.length+')</button>':'')+'<div id=list></div>'
 let input=document.querySelector('#find'),list=document.querySelector('#list')
 function render(){
 let q=bare(norm(input.value))
 list.innerHTML=guides.map(([name,rule,note,...items],n)=>bare(norm([units[n],name,rule,note,...items].join(' '))).includes(q)?'<button class=row onclick="guide('+n+')"><span>'+name+'<small>Semana '+(n+1)+' · '+units[n]+'</small></span><span class=end>'+items.filter((_,j)=>grammar[3*n+j]==='ok').length+'/3</span></button>':'').join('')||'<article>No hay coincidencias. Prueba otra palabra.</article>'
 }
 input.oninput=render;render();scrollTo(0,0)
}
function gradeG(input,ans){
 let v=norm(input)
 if(!v)return 'empty'
 return v===norm(ans)?'ok':bare(v)===bare(norm(ans))?'accent':'review'
}
function guide(n,only=false){
 let [name,rule,note,...items]=guides[n]
 A.innerHTML='<button onclick="go(8)">← Índice de gramática</button><h1>'+name+'</h1><small>Semana '+(n+1)+' · '+units[n]+'</small><article><details '+(only?'':'open')+'><summary>Cómo se usa</summary><p>'+rule+'</p><div class=result>'+note+'</div></details></article><h2>'+(only?'Reintento':'Completa las frases')+'</h2><p>Escribe solo lo que falta. Los acentos cuentan. Si consultas la solución, vuelve a intentarlo sin mirar.</p><div id=exercises></div><div id=gnav></div>'
 const host=document.querySelector('#exercises')
 items.forEach((item,j)=>{
 let k=n*3+j
 if(only&&grammar[k]!=='review')return
 let answer=item.match(/\[(.+?)\]/)[1]
 let form=document.createElement('form');form.className='drill'
 form.innerHTML='<b lang=pt-BR>'+item.replace(/\[.+?\]/,'_____')+'</b><input required autocomplete=off spellcheck=false aria-label="Respuesta '+(j+1)+'" placeholder="Escribe aquí"><button class=cta>Comprobar</button> <button type=button>Pista</button> <button type=button>Ver solución</button><p role=status></p>'
 let field=form.querySelector('input'),[submit,hint,show]=form.querySelectorAll('button'),msg=form.querySelector('p')
 if(grammar[k]==='ok')msg.textContent='Ya resuelto. Puedes practicar de nuevo.'
 field.oninput=()=>{msg.textContent=''}
 function update(v){grammar[k]=v;if(v==='ok')track(4);save();gnav()}
 hint.onclick=()=>{msg.textContent='Empieza por «'+answer[0]+'». '+answer.split(' ').length+' palabra(s).'}
 show.onclick=()=>{field.value='';msg.textContent=item.replace(/[\[\]]/g,'');if(grammar[k]!=='ok')update('review')}
 form.onsubmit=e=>{e.preventDefault();let result=gradeG(field.value,answer)
 if(result==='empty'){msg.textContent='Escribe una palabra.';return}
 msg.textContent=result==='ok'?'¡Correcto! '+item.replace(/[\[\]]/g,''):result==='accent'?'Casi. Revisa las tildes, la nasalidad o la cedilla.':'No coincide con la forma prevista. Revisa el contexto o consulta la pista.'
 update(result==='ok'?'ok':'review')}
 host.append(form)
 })
 function gnav(){
 let m=misses(),next=m.find(k=>Math.floor(k/3)!==n)
 document.querySelector('#gnav').innerHTML='<p>'+m.length+' pendientes de repaso</p>'+(next!==undefined?'<button class=cta onclick="guide('+Math.floor(next/3)+',true)">Otro error →</button>':'')+' <button onclick="go(1,'+n*6+')">Abrir semana '+(n+1)+'</button>'+(n<25?' <button onclick="guide('+(n+1)+')">Guía siguiente →</button>':'')
 }
 gnav();scrollTo(0,0)
}

const casesMed=[["Localización", "Me dói o braço.", "Onde exatamente dói?", "Bem aqui, no cotovelo direito.", "Quando começou?", "Ontem à tarde, depois da aula.", "A dor fica só aí ou aparece em outro lugar?", "Fica só no cotovelo.", "Relata dor localizada no cotovelo direito desde ontem à tarde, após a aula.", "Dor no cotovelo esquerdo após uma queda.", "No se mencionó ninguna caída. El lado indicado fue el derecho.", "cotovelo:codo;braço:brazo;do lado direito:del lado derecho;dor localizada:dolor localizado"], ["Cronología", "Ando com uma tosse chata.", "Há quanto tempo você está com tosse?", "Faz cinco dias.", "Em que momento do dia você percebe mais a tosse?", "À noite, quando vou dormir.", "O que mudou desde o início?", "Nos dois primeiros dias, eu também tossia de manhã.", "Refere tosse há cinco dias, mais perceptível à noite. Nos dois primeiros dias, também ocorria pela manhã.", "Tosse exclusivamente noturna desde ontem.", "La persona distingue los primeros días del momento actual.", "tosse:tos;tossir:toser;há cinco dias:desde hace cinco días;à noite:por la noche"], ["Aclarar una expresión", "Às vezes fico meio tonto.", "Quando você diz “tonto”, como é essa sensação?", "Parece que o chão está se mexendo.", "Quanto tempo isso costuma durar?", "Alguns segundos. Nunca marquei no relógio.", "Quando foi a última vez?", "Hoje cedo.", "Descreve sensação de movimento do chão por alguns segundos, sem duração exata. Último episódio hoje cedo.", "Relata que perdeu a consciência durante dois minutos.", "El relato no confirma pérdida de conciencia ni una duración exacta.", "tonto:mareado;chão:suelo;às vezes:a veces;alguns segundos:unos segundos"], ["Sueño y hábitos", "Ultimamente acordo cansada.", "Como tem sido seu sono?", "Acordo várias vezes durante a noite.", "Quando começou a perceber isso?", "Há umas duas semanas.", "Como isso afeta seu dia?", "Tenho dificuldade para me concentrar nas aulas.", "Refere cansaço ao acordar, despertares noturnos há cerca de duas semanas e dificuldade de concentração nas aulas.", "Dorme a noite toda sem interrupções e não percebe mudanças durante o dia.", "Várias vezes expresa repetición y umas indica aproximación.", "cansaço:cansancio;acordar:despertarse;despertares noturnos:despertares nocturnos;cerca de:alrededor de"], ["Antecedentes", "Já passei por uma cirurgia.", "Que cirurgia foi essa?", "Foi uma cirurgia no joelho.", "Você se lembra de quando foi?", "Foi em 2019, acho que em maio.", "De qual lado foi a cirurgia?", "No joelho esquerdo.", "Relata cirurgia no joelho esquerdo em 2019, possivelmente em maio.", "Cirurgia no joelho direito em maio de 2019, com data confirmada.", "Acho que no permite afirmar el mes con certeza.", "joelho:rodilla;cirurgia:cirugía;esquerdo:izquierdo;acho que:creo que"], ["Información pendiente", "Uso um remédio todos os dias.", "Você lembra o nome do remédio?", "Não lembro. A caixa ficou em casa.", "Quem costuma organizar seus remédios?", "Eu mesmo.", "Como podemos confirmar o nome depois?", "Posso trazer a caixa na próxima consulta.", "Relata uso diário de um medicamento cujo nome não recorda. Diz que pode trazer a embalagem na próxima consulta.", "Nega uso de medicamentos.", "No recordar el nombre no equivale a negar el uso.", "remédio:medicamento;embalagem:envase;uso diário:uso diario;não me lembro:no lo recuerdo"], ["Relato de un familiar", "Vim acompanhar minha filha.", "O que você percebeu em casa?", "Vi que ela comeu menos ontem.", "O que ela contou para você?", "Disse que estava sem fome.", "Quem estava com ela hoje de manhã?", "O pai. Eu estava no trabalho.", "A mãe relata que a filha comeu menos ontem e disse estar sem fome. Segundo a mãe, a criança ficou com o pai hoje de manhã.", "A mãe observou pessoalmente a criança durante toda a manhã de hoje.", "Distingue lo que vio, lo que oyó y lo que no presenció.", "acompanhar:acompañar;filha:hija;sem fome:sin hambre;segundo a mãe:según la madre"], ["Corregir el resumen", "Queria corrigir uma informação.", "Qual informação ficou errada?", "No papel diz que a dor começou hoje.", "Quando começou de fato?", "Anteontem. Hoje ela ficou mais forte.", "Então começou anteontem e piorou hoje, certo?", "Isso mesmo.", "Esclarece que a dor começou anteontem, com piora hoje. Confirma o resumo apresentado.", "A dor surgiu hoje e melhorou desde então.", "La fecha en el papel fue corregida. Piorou significa empeoró.", "anteontem:anteayer;piora:empeoramiento;ficou mais forte:se intensificó;isso mesmo:así es"]]
const jobsMed=[["Presentación", "Pode falar um pouco sobre sua trajetória?", "¿Qué experiencias te han preparado para esta etapa?", "Comecei minha formação em… Durante o curso, aprendi a… Hoje, quero aprofundar…", "Qual experiência mais influenciou sua escolha?"], ["Motivación", "Por que você escolheu esta especialidade?", "Relaciona un interés con una experiencia concreta.", "Meu interesse surgiu quando… Essa experiência me mostrou que…", "Que aspecto da especialidade você ainda quer conhecer melhor?"], ["Docencia", "Como você explicaria um assunto difícil a um colega?", "Explica cómo adaptarías el lenguaje y comprobarías la comprensión.", "Primeiro, eu perguntaria o que ele já sabe. Depois, usaria um exemplo e pediria que…", "E se a explicação não funcionasse?"], ["Equipo", "Conte uma situação em que houve uma divergência na equipe.", "Distingue el problema, tu acción y el desenlace. No identifiques a terceros.", "Havia duas propostas. Eu ouvi os argumentos, propus… e, no fim,…", "O que faria diferente hoje?"], ["Retroalimentación", "Como você reage quando recebe uma crítica?", "Menciona una dificultad y un cambio observable.", "Recebi uma orientação sobre… Passei a… Para verificar se melhorei,…", "Como percebeu que houve progresso?"], ["Objetivos", "O que espera aprender durante a residência?", "Describe una meta y cómo comprobarías tu avance.", "Gostaria de desenvolver… Pretendo acompanhar meu progresso por meio de…", "O que você gostaria de perguntar à nossa equipe?"]]
nav.push('FALA Med');paths.push('M9 3H15V9H21V15H15V21H9V15H3V9H9Z')
let med={}
function validMed(m){return !!m&&typeof m==='object'&&!Array.isArray(m)&&Object.entries(m).every(([k,v])=>/^(c[0-7]|r[0-5])$/.test(k)&&v&&typeof v.txt==='string'&&v.txt.length<=5000&&Number.isInteger(v.step)&&v.step>=0&&v.step<=3&&[0,1,2].includes(v.answer)&&typeof v.done==='boolean')}
try{let m=JSON.parse(falaStorage.getItem('falaMed'));if(validMed(m))med=m}catch{}
const glossary=casesMed.flatMap(c=>c[11].split(';').map(w=>w.split(':')))
const mp=(v,label='Escuchar')=>'<button class=listenMed type=button onclick="say(this.previousElementSibling.textContent)">▶ '+label+'</button>'
function medHome(){
 const list=(arr,key)=>arr.map(([t],i)=>'<button class=row onclick="go(9,'+(key==='c'?i:8+i)+')">'+icon(med[key+i]?.done?8:key==='c'?6:7)+'<span>'+t+'<small>'+(med[key+i]?.done?'Práctica realizada':med[key+i]?'En curso':'Sin iniciar')+'</small></span><span class=end>→</span></button>').join('')
 A.innerHTML='<header><strong>Português médico</strong><small>'+Object.values(med).filter(x=>x.done).length+' / 14 prácticas</small></header><h1>FALA Med</h1>'+clinicalCategories()+'<button class=cta onclick="advancedHome()">Estaciones clínicas cronometradas</button><p>Practica la comunicación, no el diagnóstico. Todas las escenas son ficticias. No escribas ni grabes información de pacientes reales.</p><div class=medbar><button class=cta onclick="go(9,14)">Glosario · 32 expresiones</button> <button onclick="document.querySelector(\'#resident\').scrollIntoView()">Entrevista de residencia ↓</button></div><h2>Entrevista y nota clínica</h2><p>Formula tres preguntas, redacta una nota y contrasta tu texto con el relato.</p>'+list(casesMed,'c')+'<h2 id=resident>Entrevista de residencia</h2><p>Práctica oral con preguntas de seguimiento. No reproduce un proceso oficial.</p>'+list(jobsMed,'r')
}
function medPage(n){
 scrollTo(0,0)
 if(n<0)return medHome()
 A.innerHTML='<button onclick="go(9)">← FALA Med</button><p id=voiceNote role=status></p>'
 if(n===14){
 A.innerHTML+='<h1>Glosario de consulta</h1><input class=medSearch type=search aria-label="Buscar expresión" placeholder="Busca en español o portugués"><div id=terms></div>'
 let box=A.querySelector('input')
 function filterTerms(){A.querySelector('#terms').innerHTML=glossary.map(([p,e],i)=>bare(norm(p+' '+e)).includes(bare(norm(box.value)))?'<article><b lang=pt-BR>'+p+'</b>'+mp(p)+'<p>'+e+'</p><button onclick="go(9,'+Math.floor(i/4)+')">Ver en contexto →</button></article>':'').join('')||'<p>Sin coincidencias.</p>'}
 box.oninput=filterTerms;filterTerms();return}
 let res=n>=8,idx=res?n-8:n,key=(res?'r':'c')+idx,c=(res?jobsMed:casesMed)[idx]
 let s=med[key]||{step:0,txt:'',answer:0,done:false}
 function persist(){med[key]=s;save()}
 A.innerHTML+='<h1>'+c[0]+'</h1><small>Solo datos ficticios · La respuesta escrita se guarda en este navegador.</small><article class=caseIntro><strong>'+(res?'Pregunta inicial':'Paciente o acompañante')+'</strong><h2 lang=pt-BR>'+c[1]+'</h2>'+mp(c[1])+'</article>'+(res?'<p>'+c[2]+' Habla 60 segundos y después abre la repregunta.</p>':'<p>Antes de revelar cada turno, di qué preguntarías. Compara tu pregunta con el ejemplo y escucha la respuesta.</p>')+recorder+'<div id=dialogMed></div><section id=notesMed></section>'
 function dialog(){
 let turns=A.querySelector('#dialogMed'),limit=res?1:3
 turns.innerHTML=Array.from({length:s.step},(_,j)=>'<article><strong>'+(res?'Repregunta':'Turno '+(j+1))+'</strong><h3 lang=pt-BR>'+c[res?4:2+j*2]+'</h3>'+mp()+(res?'':'<p lang=pt-BR>'+c[3+j*2]+'</p>'+mp(null,'Escuchar respuesta'))+'</article>').join('')
 if(s.step<limit){
 let b=document.createElement('button');b.className='cta';b.textContent=res?'Revelar repregunta':'Revelar turno '+(s.step+1)+' de 3';b.onclick=()=>{s.step++;persist();dialog();turns.querySelector('article:last-of-type').scrollIntoView({block:'center'})};turns.append(b);return}
 let notes=A.querySelector('#notesMed')
 notes.innerHTML='<article><h3>'+(res?'Ensayo de respuesta':'Nota de entrevista')+'</h3><p>'+(res?'Resume tu respuesta en portugués. Incluye un ejemplo y contesta la repregunta.':'Redacta dos o tres frases en tercera persona. Identifica la fuente, los detalles confirmados y cualquier duda. No añadas diagnósticos.')+'</p><textarea maxlength=5000 aria-label="Respuesta médica ficticia" rows=5 placeholder="Escribe en portugués…"></textarea><button class=cta id=compare>Revisar mi texto</button><div id=feedback></div></article>'
 let field=notes.querySelector('textarea'),fb=notes.querySelector('#feedback')
 field.value=s.txt;field.oninput=()=>{s.txt=field.value;s.done=false;s.answer=0;fb.innerHTML='';persist()}
 function compare(){
 if(!s.txt.trim()){fb.textContent='Primero escribe tu versión.';return}
 let correct=[1,2,2,1,2,1,1,2][idx]
 if(!res&&!s.answer){
 fb.innerHTML='<h3>¿Qué nota respeta el relato?</h3>'+[1,2].map(k=>'<button class=row lang=pt-BR>'+c[k===correct?8:9]+'</button>').join('')
 fb.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{s.answer=j+1;persist();compare()});return}
 fb.innerHTML=(res?'<h3>Estructura sugerida</h3><p lang=pt-BR>'+c[3]+'</p>'+mp():'<p class=result>'+(correct===s.answer?'Correcto. ':'Revisa la diferencia. ')+c[10]+'</p><h3>Nota de referencia</h3><p lang=pt-BR>'+c[8]+'</p>'+mp())+'<h3>Autoevaluación</h3><p>La app no califica tu redacción ni tu voz. Marca lo que lograste.</p>'+(res?['Respondí ambas preguntas','Di un ejemplo concreto','Expliqué qué aprendí o qué haría']:['Identifiqué quién aporta los datos','Respeté los detalles del relato','No inventé información']).map(t=>'<label><input type=checkbox '+(s.done?'checked':'')+'> '+t+'</label>').join('')+'<button class=cta id=finishMed>'+(s.done?'Volver a FALA Med':'Finalizar práctica')+'</button><p role=status></p>'
 fb.querySelector('#finishMed').onclick=()=>{if(![...fb.querySelectorAll('input')].every(x=>x.checked)){fb.querySelector('[role=status]').textContent='Revisa lo pendiente. Tu borrador queda guardado.';return}s.done=true;track(8);persist();go(9)}
 }
 notes.querySelector('#compare').onclick=compare;if(s.done||s.answer)compare()
 }
 dialog()
}

let batchRemaining=0,batchFilter=-1,memory={}
try{memory=JSON.parse(falaStorage.getItem('falaMemory1')||'{}')}catch{}
function queue(now=Date.now()){
 return deck.map((_,k)=>k).filter(k=>memory[k]?memory[k].due<=now:k<3||state[owner[k]]).sort((a,b)=>(memory[a]?.due??Infinity)-(memory[b]?.due??Infinity)||a-b)
}
function schedule(k,g){
 const step=memory[k]?.step||0,level=g===0?0:Math.min(7,step+g)
 const days=[0,1,3,7,14,30,60,120][level]
 return {step:level,due:Date.now()+(days?days*86400000:600000),label:days?days+(days===1?' día':' días'):'10 min'}
}
function rate(k,g){
 memory[k]=rateAdaptive(k,g);track(2);save();if(--batchRemaining>0)memoryView();else A.innerHTML='<article><h2>Repaso terminado</h2><button onclick=go(4)>Otro repaso</button><button onclick=go()>Inicio</button></article>'
}
function recall(k){say(deck[k][1].split(' ‧')[0])}
function memoryView(show=false){
 let q=memoryBatch(),k=q[0],seen=Object.values(memory),next=Math.min(...seen.map(x=>x.due)),fresh=q.filter(x=>!memory[x]).length
 A.innerHTML='<header><strong>FALA Memory</strong><small>'+seen.length+' de 180 vistas</small></header><h1>Repaso de hoy</h1>'+reviewOptions()+'<p>'+fresh+' nuevas · '+(q.length-fresh)+' por repasar</p><button onclick="recallHome()">Repaso acumulativo por bloques</button>'
 if(!q.length){A.innerHTML+='<article><h2>¡Al día!</h2><p>Próximo repaso: '+new Date(next).toLocaleString('es-PE',{dateStyle:'medium',timeStyle:'short'})+'.</p><button class=cta onclick="go(4)">Actualizar</button> <button onclick="go(1)">Ir a lecciones →</button></article>';return}
 A.innerHTML+='<article class=flash><strong>Día '+(owner[k]+1)+' · '+(memory[k]?'Repaso':'Nueva')+'</strong><h2>'+deck[k][0]+'</h2>'+(show?'<div class=solution lang=pt-BR>'+deck[k][1]+'</div><button onclick="recall('+k+')">▶ Escuchar</button><p>¿Qué tan fácil fue recordarlo?</p><div class=grades>'+['Otra vez','Bien','Fácil'].map((t,g)=>'<button onclick="rate('+k+','+g+')">'+t+'<br><small>'+rateAdaptive(k,g).label+'</small></button>').join('')+'</div>':'<p>Responde en voz alta antes de mirar.</p><button class=cta onclick="memoryView(true)">Mostrar respuesta</button>')+'</article><small>Se activan tarjetas al abrir una sesión. Evalúa el sentido de tu respuesta, no si usaste exactamente las mismas palabras.</small>'
}
function validMemory(m){return !!m&&typeof m==='object'&&!Array.isArray(m)&&Object.entries(m).every(([k,v])=>String(+k)===k&&Number.isInteger(+k)&&+k>=0&&+k<deck.length&&Number.isInteger(v.step)&&v.step>=0&&v.step<=7&&Number.isSafeInteger(v.due)&&v.due>0&&v.due<8640000000000000)}

let state={},key='fala01',A=document.querySelector('#app')
try{state=JSON.parse(falaStorage.getItem(key)||'{}')}catch{}
let profile={days:{},minutes:45,focus:0,last:-1,goal:6}
const validProfile=o=>o&&[5,15,45].includes(o.minutes)&&[0,1,2].includes(o.focus)&&Number.isInteger(o.last)&&o.last>=-1&&o.last<156&&[3,4,5,6,7].includes(o.goal)&&o.days&&!Array.isArray(o.days)&&typeof o.days==='object'&&Object.entries(o.days).every(([k,v])=>/^\d{4}-\d\d-\d\d$/.test(k)&&Number.isInteger(v)&&v>0&&v<=31)
try{let old=JSON.parse(falaStorage.getItem('falaProfile'));if(validProfile(old))profile=old}catch{}
function day(offset=0){let d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+offset);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function track(bit){let k=day();profile.days[k]=(profile.days[k]||0)|bit}
function setPlan(k,v){profile[k]=Number(v);save();go(0)}
function stats(){
 let checked=0,hits=0
 quiz.forEach((qs,i)=>{if(state[i]?.checked)qs.forEach((q,j)=>{let a=state[i].a[j];if(a!=null){checked++;if(a===q[2])hits++}})})
 let days=Array.from({length:7},(_,j)=>day(j-6)),active=days.filter(k=>profile.days[k]).length
 let completed=titles.filter((_,i)=>done(i)).length,seen=Object.keys(memory).length,clinical=Object.values(med).filter(m=>m.done).length,solved=Object.values(grammar).filter(x=>x==='ok').length
 let due=queue().filter(k=>memory[k]).length
 return {days,active,checked,hits,completed,seen,clinical,solved,due}
}
function plan(next){
 let {minutes,focus}=profile,lesson=['Semana '+(Math.floor(next/6)+1)+' · Día '+(next+1),titles[next],topics[next],state[next]?'Retomar lección':'Comenzar lección','go(1,'+next+')']
 if(minutes===45)return titles.every((_,i)=>done(i))?['Ciclo completo','Elige tu siguiente reto','Practica otra vez una misión de la ruta.','Explorar la ruta','go(7)']:lesson
 if(minutes===5){
 if(pending().length)return ['Recuperación','Revisa tus errores','Corrige hasta tres preguntas sin consultar tus notas.','Volver a intentar','review()']
 if(misses().length)return ['Escritura','Afina tu gramática','Vuelve a escribir las formas pendientes.','Practicar ahora','go(8);guide('+Math.floor(misses()[0]/3)+',true)']
 if(queue().length)return ['Memoria','Repaso breve','Di en voz alta hasta cinco frases antes de mirar el modelo.','Practicar tarjetas','go(4)']
 return ['Escucha','Entrena el oído','Distingue dos sonidos y repite el modelo.','Abrir laboratorio','go(5,'+Math.floor(next/6)+')']}
 if(focus===2){let j=Array.from({length:14},(_,n)=>n).find(n=>!med[n<8?'c'+n:'r'+(n-8)]?.done)??0
 return ['FALA Med',(j<8?casesMed[j]:jobsMed[j-8])[0],'Ensaya en voz alta y contrasta tu respuesta con el ejemplo.','Practicar entrevista','go(9,'+j+')']}
 if(focus===1)return ['Expresión oral','Escucha y repite','Compara tu grabación con el modelo de la semana.','Abrir laboratorio','go(5,'+Math.floor(next/6)+')']
 let n=misses().length?Math.floor(misses()[0]/3):Math.floor(next/6)
 return ['Gramática · Semana '+(n+1),guides[n][0],'Revisa una regla y completa tres frases sin opciones.','Abrir guía','go(8,'+n+')']
}
function home(next){
 let [label,t,desc,button,action]=plan(next),s=stats()
 return `<div class="line greet"><h1>Olá, ${window.FALA_SYNC?.name()||'Jose'}!</h1><div class=segments aria-label="Tiempo disponible">${[5,15,45].map(m=>'<button aria-pressed="'+(profile.minutes===m)+'" onclick="setPlan(\'minutes\','+m+')">'+m+' min</button>').join('')}</div></div>
 ${profile.minutes===15?'<div class=focus>Enfoque '+['Gramática','Voz','Medicina'].map((t,j)=>'<button class="chip" aria-pressed="'+(profile.focus===j)+'" onclick="setPlan(\'focus\','+j+')">'+t+'</button>').join('')+'</div>':''}
 <div class=hero><img src="rio.svg" alt=""><section><strong>${label} · ${profile.minutes} min</strong><h2>${t}</h2><p>${desc}</p><button class=cta onclick="${action}">${button} →</button></section></div>
 <div class=metrics>${[['Lecciones',s.completed,156,1],['Tarjetas vistas',s.seen,180,4],['FALA Med',s.clinical,14,9]].map(([t,n,total,p])=>`<button onclick="go(${p})"><small>${t}</small><span>${n} <small>/ ${total}</small></span><progress aria-label="${t}" value="${n}" max="${total}"></progress></button>`).join('')}</div>`
}
function calendar(s){
 return `<article class=weekly><div class=line><b>Últimos 7 días</b><label>Meta <select aria-label="Días de estudio" onchange="profile.goal=Number(this.value);save();document.querySelector('#weekText').textContent=weeklyText(stats())">${[3,4,5,6,7].map(n=>'<option value="'+n+'" '+(profile.goal===n?'selected':'')+'>'+n+' días</option>').join('')}</select></label></div>
 <div class=days>${s.days.map((d,j)=>{let date=new Date(d+'T12:00:00');return '<div class="'+(profile.days[d]?'studied':'')+'"><small>'+date.toLocaleDateString('es-PE',{weekday:'short'})+'</small><b>'+date.getDate()+'</b><small>'+(profile.days[d]?'✓':j===6?'Hoy':'·')+'</small></div>'}).join('')}</div>
 <div class=line><small id=weekText>${weeklyText(s)}</small><button onclick="go(2)">Ver progreso →</button></div></article>`
}
function weeklyText(s){return s.active>=profile.goal?'Meta alcanzada · '+s.active+' días activos':s.active+' de '+profile.goal+' días activos'}
function summary(){
 let s=stats()
 let milestones=[['Primer intercambio',s.completed,1],['Primera semana completa',Array.from({length:6},(_,j)=>done(j)).filter(Boolean).length,6],['Memoria en marcha',s.seen,30],['Escritura',s.solved,20],['Práctica médica',s.clinical,1],['Medio recorrido',s.completed,78],['Curso completo',s.completed,156]]
 return `
 <article><strong>Respuestas de lecciones</strong><h2>${s.checked?Math.round(s.hits*100/s.checked)+'% de aciertos':'Sin intentos comprobados'}</h2><p>${s.hits} de ${s.checked} respuestas correctas en los últimos intentos comprobados.</p><p>Gramática: ${s.solved}/78 · Tarjetas por repasar: ${s.due}</p><button onclick="go(2,3);document.querySelector('#legacyCopies').open=true;document.querySelector('#backup').scrollIntoView()">Guardar o importar respaldo ↓</button></article>
 <h2>Logros</h2><div class=badges>${milestones.map(([name,n,max])=>`<div class="${n>=max?'won':''}"><b>${n>=max?'✓ ':''}${name}</b><small>${Math.min(n,max)} / ${max}</small></div>`).join('')}</div><h2>Detalle por semana</h2>`
}

function save(){try{falaStorage.setItem('falaTests',JSON.stringify(attempts));falaStorage.setItem('falaStories',JSON.stringify(storyState));falaStorage.setItem('falaProfile',JSON.stringify(profile));falaStorage.setItem('falaMed',JSON.stringify(med));falaStorage.setItem('falaG',JSON.stringify(grammar));falaStorage.setItem(key,JSON.stringify(state));falaStorage.setItem('falaMemory1',JSON.stringify(memory))}catch{document.querySelector('#warn').textContent='No se pudo guardar. Exporta tu avance antes de cerrar.'}}
const done=i=>state[i]?.done,score=i=>quiz[i].filter((q,j)=>state[i]?.a[j]===q[2]).length
function pending(){return quiz.flatMap((qs,i)=>qs.map((q,j)=>state[i]?.checked&&state[i].a[j]!=null&&state[i].a[j]!==q[2]&&!state[i].fixed?.[j]?[i,j]:null).filter(Boolean))}
function review(){
let pair=pending()[0];if(!pair)return go(2)
let [i,j]=pair,[q,o,r,e]=quiz[i][j]
A.innerHTML='<button onclick="go(2)">← Progreso</button><h2>Repaso · Día '+(i+1)+'</h2><article>'+(i>=6?listen(i):'<button onclick="go(1,'+i+')">Consultar lección ↗</button>')+'<h3>'+q+'</h3>'+o.split('|').map((t,k)=>'<button class=row>'+t+'</button>').join('')+'<div id=note></div></article>'
A.querySelectorAll('.row').forEach((b,k)=>b.onclick=()=>{let ok=k===r;if(ok){(state[i].fixed??={})[j]=true;track(1);save();A.querySelectorAll('.row').forEach(x=>x.disabled=true)}
A.querySelector('#note').innerHTML=(ok?'¡Correcto! ':'Inténtalo otra vez. ')+e+(ok?'<br><button class=cta onclick="review()">Continuar</button>':'')});scrollTo(0,0)}
nav.push('Léxico');paths.push('M10 3a7 7 0 1 0 0 14a7 7 0 1 0 0-14M15 15l6 6')
const verbData=`ser|ser|sou é somos são|fui foi fomos foram|era era éramos eram
estar|estar|estou está estamos estão|estive esteve estivemos estiveram|estava estava estávamos estavam
ter|tener|tenho tem temos têm|tive teve tivemos tiveram|tinha tinha tínhamos tinham
ir|ir|vou vai vamos vão|fui foi fomos foram|ia ia íamos iam
fazer|hacer|faço faz fazemos fazem|fiz fez fizemos fizeram|fazia fazia fazíamos faziam
dizer|decir|digo diz dizemos dizem|disse disse dissemos disseram|dizia dizia dizíamos diziam
poder|poder|posso pode podemos podem|pude pôde pudemos puderam|podia podia podíamos podiam
querer|querer|quero quer queremos querem|quis quis quisemos quiseram|queria queria queríamos queriam
saber|saber|sei sabe sabemos sabem|soube soube soubemos souberam|sabia sabia sabíamos sabiam
ver|ver|vejo vê vemos veem|vi viu vimos viram|via via víamos viam
vir|venir|venho vem vimos vêm|vim veio viemos vieram|vinha vinha vínhamos vinham
dar|dar|dou dá damos dão|dei deu demos deram|dava dava dávamos davam
ler|leer|leio lê lemos leem|li leu lemos leram|lia lia líamos liam
ouvir|oír|ouço ouve ouvimos ouvem
pedir|pedir|peço pede pedimos pedem
dormir|dormir|durmo dorme dormimos dormem
sentir|sentir|sinto sente sentimos sentem
seguir|seguir|sigo segue seguimos seguem
conseguir|conseguir|consigo consegue conseguimos conseguem
chegar|llegar||cheguei chegou chegamos chegaram
ficar|quedarse / estar ubicado||fiquei ficou ficamos ficaram
começar|empezar||comecei começou começamos começaram
estudar|estudiar
falar|hablar
trabalhar|trabajar
morar|vivir
gostar|gustar
precisar|necesitar
perguntar|preguntar
responder|responder
aprender|aprender
escrever|escribir
comer|comer
beber|beber
abrir|abrir
partir|partir
confirmar|confirmar
explicar|explicar
examinar|examinar
acompanhar|acompañar`.split('\n').map(r=>r.split('|')).sort((a,b)=>a[0].localeCompare(b[0],'pt'))
const people=['Eu','Você / ele / ela','Nós','Vocês / eles / elas'],times=['Presente','Pretérito perfeito','Pretérito imperfeito','Futuro con ir']
function forms(v,t){
 let [inf]=v,ending=inf.slice(-2),root=inf.slice(0,-2)
 if(t===3)return ['vou','vai','vamos','vão'].map(x=>x+' '+inf)
 if(v[t+2])return v[t+2].split(' ')
 let suffix={ar:['o a amos am','ei ou amos aram','ava ava ávamos avam'],er:['o e emos em','i eu emos eram','ia ia íamos iam'],ir:['o e imos em','i iu imos iram','ia ia íamos iam']}[ending]
 return suffix[t].split(' ').map(x=>root+x)
}
const words=`sobrenome|apellido
apelido|apodo
prédio|edificio
ponto de ônibus|parada de autobús
ônibus|autobús
bairro|barrio
andar|piso de un edificio
térreo|planta baja
vaga|plaza disponible
aluguel|alquiler
quarto|habitación
cozinha|cocina
banheiro|baño
chave|llave
endereço|dirección
rua|calle
esquerda|izquierda
direita|derecha
perto|cerca
longe|lejos
a pé|a pie
pão|pan
açúcar|azúcar
suco|jugo
copo|vaso
xícara|taza
garfo|tenedor
faca|cuchillo de mesa
colher|cuchara
conta|cuenta
troco|vuelto
café da manhã|desayuno
almoço|almuerzo
jantar|cena
hoje|hoy
ontem|ayer
amanhã|mañana
de manhã|por la mañana
cedo|temprano
ainda|todavía
depois|después
antes|antes
sempre|siempre
nunca|nunca
aula|clase
prova|examen
faculdade|facultad
equipe|equipo de personas
inscrição|inscripción
plantão|guardia
prontuário|historia clínica
queixa principal|motivo principal de consulta
consulta|consulta
alta|alta médica
curativo|apósito / curación
relatório|informe
prazo|plazo
bolsa de estudos|beca
pasta|carpeta
oficina|taller
assinatura|firma
escritório|oficina administrativa
esquisito|extraño
sucesso|éxito
embaraçado|avergonzado
grávida|embarazada`.split('\n').map(r=>r.split('|'))
const cleanLex=x=>bare(norm(x))
const lexicon=[...words.map(x=>[...x,'Vocabulario']),...glossary.map(x=>[...x,'Medicina']),...verbData.map(([p,e],j)=>[p,e,'Verbos',j]),...deck.map(([e,p],j)=>[p,e,'Frases',j])]
function lex(tab=0){
 release();stopSound();scrollTo(0,0)
 A.innerHTML='<h1>Léxico</h1><div class=lexnav>'+['Diccionario','Conjugador','Práctica'].map((x,j)=>'<button class=chip aria-pressed="'+(j===tab)+'" onclick="lex('+j+')">'+x+'</button>').join('')+'</div><p role=status id=voiceNote></p><section id=lexBody></section>'
 if(tab===1)return verbPanel(verbData.findIndex(v=>v[0]==='ser'))
 if(tab===2)return trainMenu()
 let body=document.querySelector('#lexBody')
 body.innerHTML='<input class=medSearch type=search placeholder="Busca en español o portugués" aria-label="Buscar término"><select aria-label="Categoría">'+['Todo','Vocabulario','Medicina','Verbos','Frases'].map(x=>'<option>'+x+'</option>').join('')+'</select><div id=entries></div>'
 let box=body.querySelector('input'),filter=body.querySelector('select'),list=body.querySelector('#entries')
 function render(max=12){
 let q=cleanLex(box.value),results=lexicon.filter(([p,e,t,j])=>(filter.value==='Todo'||filter.value===t)&&(!q||cleanLex(p+' '+e).includes(q)||t==='Verbos'&&[0,1,2].some(k=>forms(verbData[j],k).some(x=>cleanLex(x)===q))))
 results.sort((a,b)=>rank(a)-rank(b))
 function rank([p,e,t]){return !q?0:[p,e].some(x=>norm(x)===norm(box.value))?0:[p,e].some(x=>cleanLex(x)===q)?1:t==='Verbos'?2:3}
 list.innerHTML='<p>'+results.length+' resultados</p>'+results.slice(0,max).map(([p,e,t,j])=>'<article><small>'+t+'</small><h3 lang=pt-BR>'+p+'</h3>'+mp()+'<p>'+e+'</p>'+(t==='Verbos'?'<button onclick="lex(1);verbPanel('+j+')">Conjugar →</button>':t==='Frases'?'<button onclick="go(1,'+owner[j]+')">Día '+(owner[j]+1)+' →</button>':'')+'</article>').join('')
 if(results.length>max){let more=document.createElement('button');more.className='cta';more.textContent='Mostrar más';more.onclick=()=>render(max+12);list.append(more)}
 }
 box.oninput=filter.onchange=()=>render();render()
}
function verbPanel(n,t=0){
 let v=verbData[n],f=forms(v,t),body=document.querySelector('#lexBody')
 let examples=deck.filter(([e,p])=>f.some(x=>(' '+norm(p)+' ').includes(' '+x+' '))).slice(0,2)
 body.innerHTML=pick('verbPanel',n,verbData.map(([p,e])=>p+' · '+e))+'<div class=lexnav>'+times.map((x,k)=>'<button class=chip aria-pressed="'+(t===k)+'" onclick="verbPanel('+n+','+k+')">'+x+'</button>').join('')+'</div><article>'+people.map((p,j)=>'<div class=vline><small>'+p+'</small><b lang=pt-BR>'+f[j]+'</b>'+mp()+'</div>').join('')+'<p><small>A gente usa la forma de você. Se muestran cuatro grupos frecuentes del portugués brasileño.</small></p><button class=cta onclick="startRound('+n+','+t+')">Practicar estas formas</button></article>'+(examples.length?'<h3>Coincidencias en el curso</h3><small>Una forma puede corresponder a más de un verbo o tiempo. Fíjate en el sentido.</small>'+examples.map(([e,p])=>'<article><b lang=pt-BR>'+p+'</b>'+mp()+'<p>'+e+'</p></article>').join(''):'')
}
function cloze(j){
 let [es,pt]=deck[j],all=[...pt.matchAll(/[\p{L}]+/gu)].filter(x=>x[0].length>=3)
 let word=all.sort((a,b)=>b[0].length-a[0].length)[0]
 return [pt.slice(0,word.index)+'____'+pt.slice(word.index+word[0].length),es,word[0],pt]
}
function trainMenu(){
 document.querySelector('#lexBody').innerHTML='<article><h2>Frases del curso</h2><p>Completa la palabra que falta. Las rondas son independientes de tus notas.</p>'+pick('chooseWeek',0,units)+'<button class=cta onclick="startRound(-1,Number(this.previousElementSibling.value))">Practicar esta semana</button></article><article><h3>Verbos</h3><p>Conjuga cinco verbos en distintos tiempos y personas.</p><button class=cta onclick="startRound(-2,0)">Ronda mixta</button></article>'
}
function chooseWeek(){}
function vquestion(n,t,j){
 let v=verbData[n],a=forms(v,t)[j],pronoun=['Eu','Você','Nós','Vocês'][j]
 return [pronoun+' ____',v[0]+' · '+v[1]+' · '+times[t],a,pronoun+' '+a]
}
function startRound(n,t){
 let mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])
 let qs=n===-1?mix(deck.map((x,i)=>i).filter(i=>Math.floor(owner[i]/6)===t)).slice(0,6).map(cloze):n===-2?mix(verbData.map((v,i)=>i)).slice(0,5).map((i,k)=>vquestion(i,k%4,Math.floor(Math.random()*4))):mix([0,1,2,3]).map(j=>vquestion(n,t,j))
 round(qs)
}
function round(qs){
 let i=0,miss=[],body=document.querySelector('#lexBody')
 function next(){
 if(i===qs.length){body.innerHTML='<article><h2>'+ (i-miss.length)+' de '+i+' sin ayuda</h2><p>'+ (miss.length?'Vuelve a intentar las frases que te costaron.':'¡Muito bem!')+'</p>'+(miss.length?'<button class=cta>Repetir pendientes</button>':'')+' <button onclick="lex(2)">Elegir otra ronda</button></article>';if(miss.length)body.querySelector('.cta').onclick=()=>round(miss);return}
 let [q,h,a,pt]=qs[i],help=false
 body.innerHTML='<form class=drill><small>Ronda · '+(i+1)+' / '+qs.length+'</small><h2 lang=pt-BR>'+q+'</h2><p>'+h+'</p><input aria-label="Palabra o forma verbal" required autocomplete=off spellcheck=false placeholder="Escribe en portugués"><button class=cta>Comprobar</button><button type=button>Pista</button><button type=button>Ver respuesta</button><p role=status></p></form>'
 let form=body.querySelector('form'),field=form.querySelector('input'),msg=form.querySelector('[role=status]'),[submit,hint,show]=form.querySelectorAll('button')
 function finish(correct){if(help||!correct)miss.push(qs[i]);field.disabled=true;hint.remove();show.remove();msg.textContent=(correct?'¡Correcto! ':'Respuesta: ')+a;submit.textContent='Continuar →';submit.type='button';submit.onclick=()=>{i++;next()};let listen=document.createElement('button');listen.type='button';listen.textContent='▶ Escuchar';listen.onclick=()=>say(pt);form.append(listen)}
 hint.onclick=()=>{help=true;msg.textContent='Empieza por '+a[0]+' · '+a.split(' ').length+' palabra(s).'}
 show.onclick=()=>finish(false)
 form.onsubmit=e=>{e.preventDefault();let result=gradeG(field.value,a);if(result==='ok')return finish(true);help=true;msg.textContent=result==='accent'?'Revisa los acentos o la cedilla.':'Prueba otra vez o consulta la respuesta del modelo.'}
 }
 next()
}

const stories=[[["A mala azul", "mala = maleta · esteira = cinta de equipaje · alça = asa"], ["Você chega a São Paulo. Na esteira há duas malas azuis. Uma tem uma fita amarela. A outra tem uma fita verde. Você se lembra de uma coisa: sua mala tem uma etiqueta com o nome Jose.", "O que identifica a sua mala com certeza?", "O nome na etiqueta", "A cor da fita", "El narrador recuerda el nombre, no el color de la cinta."], ["Vou olhar as etiquetas.", "A mala com a fita verde é de Joana. Na outra, você lê seu nome. Ao levantar a mala, percebe que a alça está solta. Você tira uma foto antes de sair.", "Qual mala você leva?", "A da fita amarela", "A da fita verde", "La de cinta verde pertenece a Joana. La otra lleva tu nombre."], ["Vou pedir ajuda no balcão.", "O funcionário pergunta pelo seu comprovante. Você mostra o papel. Ele confere o número e aponta para uma terceira mala, ainda no carrinho. É a sua! As duas da esteira são de outras pessoas.", "Onde estava sua mala?", "No carrinho", "Na esteira", "Carrinho es el carrito. Ninguna de las dos maletas de la cinta era tuya."]], [["O primeiro café", "pão de queijo = pan de queso · troco = vuelto · levar = llevar"], ["Ana, sua colega de curso, espera na entrada da estação. Ela manda uma mensagem: “Estou de casaco vermelho. Não precisa correr. O próximo trem só sai às dez.” São nove e vinte. Você vê uma padaria.", "Quanto tempo falta para o trem sair?", "Quarenta minutos", "Vinte minutos", "Desde las 9:20 hasta las 10:00 faltan 40 minutos."], ["Vou comprar algo para nós.", "Você pede dois cafés. “Só temos um copo para viagem”, diz o atendente. Ana já tomou café em casa. Então você leva um café para você e dois pães de queijo para dividir.", "Por que um copo foi suficiente?", "Ana já tinha tomado café.", "A padaria não tinha café.", "El problema eran los vasos para llevar. Ana ya había desayunado."], ["Vou encontrar a Ana primeiro.", "Você vê um casaco vermelho. “Ana?” A mulher sorri: “Sou a irmã dela. A Ana foi comprar as passagens.” Vocês se sentam perto da bilheteria e esperam a volta de Ana.", "Quem você encontra primeiro?", "A irmã de Ana", "A própria Ana", "El abrigo no bastaba para identificar a Ana. Bilheteria es la taquilla."]], [["Uma rua, dois números", "esquina = esquina · quadra = cuadra · portão = portón"], ["A aula começa às oito. No celular, você lê “Rua das Flores, 130”. Mas o bilhete que Ana escreveu ontem diz 103. Às sete e meia, você chega à rua. Os dois prédios têm um portão azul. Você precisa confirmar o endereço antes de entrar.", "Qual número está no bilhete de papel?", "103", "130", "El 130 figura en el celular, no en la nota de Ana."], ["Vou ligar para a secretaria.", "“O número 130 é o endereço antigo”, explica a atendente. “Hoje estamos no 103, mas a entrada dos alunos fica na rua lateral.” Você dá a volta na quadra e chega antes da chamada.", "Por onde entram os alunos?", "Pela rua lateral", "Pelo portão da frente", "El número correcto y el acceso de estudiantes son datos distintos."], ["Vou perguntar ao porteiro do 130.", "“A escola se mudou, mas hoje o professor reservou nosso auditório”, responde o porteiro. Você confere a lista do evento. Seu nome está lá. Desta vez, a aula é no prédio antigo.", "O que confirma a informação do porteiro?", "Seu nome na lista do evento", "A cor do portão", "Los dos edificios tenían el mismo color de portón; la lista distingue el evento."]], [["A visita ao apartamento", "aluguel = alquiler · caução = garantía · à parte = por separado"], ["É sábado. Você visita um apartamento perto da faculdade. O aluguel inclui água e internet. A luz é cobrada à parte. A proprietária oferece dois quartos pelo mesmo preço. Um dá para a avenida e recebe sol de manhã. O outro fica nos fundos, longe do trânsito. À noite, você costuma estudar em voz alta.", "Qual despesa não está incluída?", "A conta de luz", "A internet", "À parte indica que la electricidad se paga por separado."], ["Prefiro o quarto dos fundos.", "O quarto é silencioso, mas a parede é fina. Do outro lado mora uma estudante que dorme cedo. Vocês combinam que, depois das dez, você vai ensaiar suas apresentações na sala de estudos do térreo.", "O que vocês combinaram?", "Mudar o local de ensaio depois das dez", "Parar de estudar à noite", "Cambia el lugar, no el hábito de estudiar."], ["Quero testar o quarto da avenida.", "Com a janela fechada, quase não se ouvem os carros. A proprietária avisa que a janela só abre pela metade. Você decide voltar numa tarde quente para avaliar a ventilação antes de assinar o contrato.", "Por que você adia a decisão?", "Para testar a ventilação", "Para negociar o aluguel", "La visita adicional se debe a la ventana, no al precio."]], [["Uma troca de plantão", "plantão = guardia · folga = día libre · escala = rol de turnos"], ["Na quarta-feira, você recebe um áudio de Ana: “Sei que você pediu folga no sábado. A minha apresentação foi antecipada e agora caiu justamente nesse dia. Será que a gente consegue trocar os horários? Posso assumir sua sexta à noite.” A escala ainda não foi atualizada, e toda troca precisa ser confirmada pela coordenação.", "O que mudou para Ana?", "A data da apresentação", "A duração do plantão", "Antecipada significa que la presentación se adelantó."], ["Vou consultar a coordenação.", "A coordenadora responde que a troca é possível, desde que os dois enviem a solicitação por escrito até o meio-dia. Você envia sua parte às onze. Ana envia a dela quinze minutos depois. À tarde, chega a escala corrigida.", "Quando Ana enviou a solicitação?", "Às onze e quinze", "Às doze e quinze", "Quinze minutos depois toma como punto de partida las once."], ["Vou propor uma alternativa.", "Você não pode assumir o sábado inteiro. Bruno se oferece para cobrir a manhã se você ficar à tarde. Ana aceita a ideia, mas, quando vocês saem da reunião, ainda não há resposta da coordenação.", "O que permanece pendente?", "A autorização da coordenação", "A proposta de Bruno", "El acuerdo entre compañeros todavía no equivale a la aprobación."]], [["O que ficou no papel", "relato = relato · prontuário = historia clínica · por enquanto = por ahora"], ["Durante uma aula de comunicação, uma atriz interpreta uma paciente. Ela explica: “Senti uma coisa estranha na segunda, mas só faltei ao trabalho na quarta.” No rascunho de um colega está escrito que tudo começou na quarta. A professora pede que você esclareça a diferença sem sugerir uma resposta à atriz.", "A que se refere a quarta-feira na fala inicial?", "À ausência no trabalho", "Ao início da sensação", "El relato distingue dos momentos: aparición y ausencia laboral."], ["Pode me contar o que aconteceu em cada dia?", "“Na segunda, eu estava voltando para casa quando percebi aquilo. Na terça, trabalhei normalmente. Na quarta, preferi ficar em casa.” Você separa a sequência em três frases e pede à atriz que confira o resumo. Ela concorda.", "Que informação foi acrescentada?", "Ela trabalhou na terça.", "Ela faltou na terça.", "Trabalhei normalmente aclara lo ocurrido el martes."], ["Como você descreveria essa coisa estranha?", "“Era como se o chão estivesse balançando. Não sei por quanto tempo.” Você registra as palavras da atriz e volta às datas já mencionadas. A professora pergunta qual informação continua sem resposta.", "O que não se pode afirmar?", "A duração exata da sensação", "O dia em que ela faltou ao trabalho", "La actriz no sabe cuánto duró la sensación. No se debe inventar la duración."]], [["O resumo do seminário", "amostra = muestra · levantamento = recopilación de datos · ressalva = salvedad"], ["No seminário de educação, uma colega apresenta um levantamento fictício. Vinte estudantes escolheram entre revisar em grupo ou estudar sozinhos. No fim do mês, o primeiro grupo lembrou mais palavras. O título provisório do cartaz diz: “Estudar em grupo melhora a memória de todos”. Ana olha para você e pergunta se o título diz mais do que os dados permitem.", "Como os participantes foram distribuídos?", "Cada estudante escolheu a modalidade.", "A equipe fez um sorteio.", "Escolheram indica una decisión de los participantes, no una asignación al azar."], ["Vou perguntar sobre a experiência anterior.", "A colega abre outra tabela. Quase todos os participantes do grupo já tinham estudado português, ao contrário de boa parte dos demais. Você propõe mencionar essa diferença antes de comparar os resultados, sem dizer que ela necessariamente explica tudo.", "Por que a tabela é relevante?", "Os grupos tinham experiências diferentes.", "A tabela prova que o método não funciona.", "La diferencia previa exige cautela, pero no demuestra por sí sola qué causó el resultado."], ["Vou sugerir outro título.", "Você propõe: “Nesta turma, quem revisou em grupo lembrou mais palavras”. A colega aceita a mudança, mas quer manter uma nota sobre o tamanho da amostra. Vocês deixam a descrição dos vinte participantes logo abaixo do título.", "O que a expressão “nesta turma” modifica?", "Limita o alcance da afirmação.", "Garante o mesmo efeito em outras turmas.", "La nueva redacción limita la afirmación a la clase observada."]], [["A última pergunta", "edital = bases de la convocatoria · retorno = respuesta · aprimorar = perfeccionar"], ["Em uma entrevista simulada para a residência, a banca pergunta o que você aprendeu ao organizar oficinas para estudantes. Você já havia ensaiado uma resposta sobre o número de participantes e as horas de aula. Antes que comece, uma professora acrescenta: “Não quero apenas saber o que você fez. Conte um momento em que precisou mudar de ideia.”", "O que a professora quer ouvir?", "Um exemplo de mudança de perspectiva", "Apenas o total de horas de aula", "La profesora pide un episodio de aprendizaje, no una lista de cifras."], ["Vou falar de uma aula que precisei adaptar.", "“Eu achava que repetir a explicação seria suficiente. Quando pedi a um aluno que explicasse com as próprias palavras, percebi onde estava a dúvida. Passei a reservar tempo para ouvir o raciocínio da turma.” A professora pergunta como você aplicaria essa experiência em uma equipe nova.", "O que levou à mudança?", "Ouvir a explicação do aluno", "Aumentar o número de participantes", "El cambio nació al escuchar el razonamiento del estudiante."], ["Vou contar como recebi uma crítica.", "“Uma colega observou que eu respondia antes de os alunos terminarem as perguntas. No início, achei que estava economizando tempo. Depois, combinei com ela que observaria uma segunda oficina e me daria um retorno.” A banca quer saber se essa segunda observação já aconteceu. Você explica que ela está marcada para a próxima semana.", "O que ainda não ocorreu?", "A observação da segunda oficina", "A primeira crítica da colega", "Está marcada expresa un acuerdo futuro, no un hecho consumado."]]]
nav.push('Historias');paths.push('M3 3H17V8M3 3V21H17V16M10 7L21 12L10 17Z')
let storyState={}
function validStories(s){return s&&typeof s==='object'&&!Array.isArray(s)&&Object.entries(s).every(([k,x])=>/^[0-7]$/.test(k)&&x&&[0,1].includes(x.path)&&Object.hasOwn(x,x.path)&&[0,1].every(r=>!Object.hasOwn(x,r)||(x[r]&&typeof x[r].note==='string'&&x[r].note.length<=2000&&Array.isArray(x[r].a)&&x[r].a.length<=2&&x[r].a.every(a=>a==null||[0,1].includes(a))&&typeof x[r].checked==='boolean')))}
try{let val=JSON.parse(falaStorage.getItem('falaStories'));if(validStories(val))storyState=val}catch{}
function visited(n){return [0,1].filter(r=>storyState[n]?.[r]?.checked).length}
function shelf(){
 let count=stories.reduce((t,_,n)=>t+visited(n),0)
 A.innerHTML='<header><strong>Minha vida no Brasil</strong><small>'+count+' / 16 finales evaluados</small></header><div class=hero><img src="rio.svg" alt=""><section><h1>Historias</h1><p>Escucha, lee y decide cómo continúa la escena. Puedes explorar ambos finales.</p></section></div>'
 stories.forEach((s,n)=>{
 if([0,3,5].includes(n))A.innerHTML+='<h2>'+(n===0?'Primeros encuentros':n===3?'Decisiones cotidianas':'Vida académica')+'</h2>'
 A.innerHTML+='<button class=row onclick="go(11,'+n+')"><span class=symbol>'+icon(visited(n)===2?8:1)+'</span><span>'+s[0][0]+'<small>'+s[1][0].split(' ').length+' palabras al inicio · '+visited(n)+'/2 finales</small></span><span class=end>→</span></button>'
 })
}
function tale(n){
 if(n<0)return shelf()
 let [[title,words],opening,...branches]=stories[n],data=storyState[n],r=data?.path
 function passage(text,heading){
 return '<article><strong>'+heading+'</strong><div><button class=cta onclick="say(this.parentElement.nextElementSibling.querySelector(\'p\').textContent)">▶ Escuchar</button> <button onclick="say(this.parentElement.nextElementSibling.querySelector(\'p\').textContent,.75)">Más lento</button> <button onclick="stopSound()">Detener</button></div><details><summary>Leer en portugués</summary><p lang=pt-BR class=passage>'+text+'</p></details></article>'
 }
 A.innerHTML='<button onclick="go(11)">← Historias</button><h1>'+title+'</h1><p id=voiceNote role=status></p><small>Ficción · Voz sintética en portugués. Escucha antes de abrir el texto.</small>'+passage(opening[0],'Inicio')+'<details><summary>Vocabulario de apoyo</summary><p>'+words+'</p></details><h2>¿Qué decides?</h2><div id=choices></div><section id=ending></section>'
 let choices=A.querySelector('#choices'),ending=A.querySelector('#ending')
 function view(jump){
 choices.innerHTML=branches.map((x,k)=>'<button class="row option" aria-pressed="'+(k===r)+'">'+x[0]+(data?.[k]?.checked?' ✓':'')+'</button>').join('')
 choices.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{
 stopSound();data=storyState[n]??={};r=data.path=k;data[k]??={note:'',a:[],checked:false};save();view(true)})
 if(!data)return
 let current=data[r],line=branches[r],qs=[opening.slice(1),line.slice(2)]
 ending.innerHTML=passage(line[1],'Desenlace · '+(r+1))+'<article><h3>Cuéntalo con tus palabras</h3><p>Escribe dos frases en portugués: ¿qué decidiste y qué cambió? Este borrador es opcional y no se califica.</p><textarea rows=3 maxlength=2000 aria-label="Resumen del desenlace"></textarea></article><h2>Comprensión</h2><form id=storyForm></form>'
 let box=ending.querySelector('textarea'),form=ending.querySelector('form')
 box.value=current.note;box.oninput=()=>{current.note=box.value;save()}
 function questions(){
 form.innerHTML=qs.map(([q,a,b,e],k)=>{
 let right=(n+k+(k?r:0))%2
 return '<article><b>'+q+'</b>'+[0,1].map(v=>'<label><input required type=radio name="sq'+k+'" value="'+v+'" '+(current.a[k]===v?'checked':'')+(current.checked?' disabled':'')+'> '+(v===right?a:b)+'</label>').join('')+(current.checked?'<p class=result>'+(current.a[k]===right?'Correcto. ':'Revisa el relato. ')+e+'</p>':'')+'</article>'
 }).join('')+(current.checked?'<button type=button class=cta id=other>Explorar otro final</button> <button type=button id=again>Reintentar preguntas</button> <button type=button onclick="go(11,'+(n===7?-1:n+1)+')">'+(n===7?'Historias':'Siguiente historia')+' →</button>':'<button class=cta>Comprobar respuestas</button>')
 if(current.checked){
 form.querySelector('#other').onclick=()=>choices.querySelectorAll('button')[1-r].click()
 form.querySelector('#again').onclick=()=>{current.checked=false;current.a=[];save();view(false)}
 }
 form.onchange=e=>{current.a[Number(e.target.name.slice(2))]=Number(e.target.value);save()}
 form.onsubmit=e=>{e.preventDefault();if(current.checked||![0,1].every(k=>current.a[k]!=null))return;current.checked=true;track(1);save();view(false);document.querySelector('#storyForm').scrollIntoView()}
 }
 questions();if(jump)ending.scrollIntoView()
 }
 view(false)
}

const tests=[[["4", "Primeiro dia de aula"], ["Oi, sou a Luana. A turma de português se encontra na sala quinze, não na cinquenta. Chegue às oito e meia para retirar o material. A aula começa às nove."], ["Em que sala será a aula?", "15", "50", "9", "Quinze es 15; cinquenta es 50."], ["Quando começa a aula?", "Às nove", "Às oito", "Às oito e meia", "Retirar el material y empezar la clase son momentos distintos."], ["Crachá de visitante • Nome: Caio Mendes. Cidade natal: Natal. Residência atual: Lima. Retirada do crachá: recepção da biblioteca, apenas pela manhã."], ["Onde Caio mora hoje?", "Em Lima", "Em Natal", "Em Recife", "Residência atual indica dónde vive ahora."], ["Onde retirar o crachá?", "Na biblioteca", "Na sala de aula", "Na cantina", "Recepção da biblioteca es la recepción de la biblioteca."], ["Eu ___ do Peru.", "sou", "somos", "é", "Eu pide la primera persona del singular."], ["As alunas estão ___ sala.", "na", "nas", "no", "Em + a forma na."], ["Escribe a Luana. Preséntate, di dónde vives y confirma la hora para recoger el material.", "Preséntate ante un compañero, deletrea tu apellido y pregúntale de dónde es.", "Oi, Luana! Sou o Rui, moro em Lima e vou chegar às oito e meia para pegar o material."]], [["8", "Um sábado na cidade"], ["A feira mudou de lugar. Desça no ponto depois da ponte e atravesse a rua. A entrada fica ao lado da farmácia. Não precisa voltar até a praça."], ["Onde a pessoa deve descer?", "Depois da ponte", "Antes da ponte", "Na praça", "Depois da ponte indica que ya cruzó el puente."], ["O que fica junto à entrada?", "Uma farmácia", "Um banco", "Uma escola", "Ao lado significa al lado."], ["Cantina da feira. Suco: sete reais. Sanduíche: doze reais. Combo de suco e sanduíche: dezesseis reais. Hoje só aceitamos dinheiro. Fechamos às duas da tarde."], ["Quanto se economiza com o combo?", "Três reais", "Dois reais", "Sete reais", "Por separado cuesta 19; el combo cuesta 16."], ["Como pagar hoje?", "Em dinheiro", "Com cartão", "Com transferência", "Só aceitamos dinheiro significa únicamente efectivo."], ["___ à direita depois do banco. (você)", "Vire", "Viro", "Viramos", "La indicación a você usa vire."], ["Eu ___ ao mercado de ônibus.", "vou", "vai", "vão", "Voy se expresa con vou."], ["Envía a un amigo las indicaciones para llegar, cómo pagar y a qué hora cierra la cantina.", "Pide algo de comer y beber. El vendedor dice que no hay jugo. Propón una alternativa y pregunta cuánto cuesta.", "Desça depois da ponte e atravesse a rua. A entrada fica ao lado da farmácia. Leve dinheiro e chegue antes das duas."]], [["13", "Uma mudança de planos"], ["Ontem, enquanto eu organizava as fichas, caiu a energia. Não perdi os dados, mas terminei tarde. Por isso, hoje vou chegar meia hora depois do combinado, às dez e meia."], ["O que interrompeu o trabalho?", "Uma queda de energia", "Uma ligação", "A perda dos dados", "Caiu a energia indica un corte de luz."], ["Qual era o horário original de hoje?", "Dez horas", "Dez e meia", "Onze horas", "Resta media hora a la nueva hora, 10:30."], ["Aviso aos monitores: a reunião de quarta passou para sexta. O local permanece o mesmo, mas a apresentação será remota para quem estiver fora da cidade. Enviem os slides até quinta à noite."], ["O que não mudou?", "O local", "O dia", "A modalidade para todos", "Permanece o mesmo señala continuidad."], ["Qual é o prazo para enviar os slides?", "Quinta à noite", "Sexta de manhã", "Quarta ao meio-dia", "Até indica el límite, no el día de la reunión."], ["Eu ___ o relatório quando o telefone tocou.", "escrevia", "escreverei", "escrever", "El imperfecto presenta la acción en curso."], ["Amanhã nós vamos ___ a tarefa.", "terminar", "terminamos", "terminando", "Para este futuro usa ir más infinitivo."], ["Avisa del cambio de reunión a alguien que está de viaje. Incluye el plazo y cómo podrá participar.", "Explica qué ocurrió ayer, cómo cambió tu horario y qué harás si vuelves a llegar tarde.", "A reunião passou de quarta para sexta. Como você está viajando, pode participar a distância. Mande os slides até quinta à noite."]], [["17", "Escolher uma oficina"], ["Eu ia fazer a oficina presencial porque fica perto de casa. Só que ela coincide com o plantão. Escolhi a turma virtual, embora custe um pouco mais. As aulas ficam gravadas."], ["Por que a pessoa desistiu da turma presencial?", "Conflito de horário", "Preço alto", "Distância", "Coincide com o plantão indica un cruce de horarios."], ["Que vantagem da turma virtual foi citada?", "Acesso às gravações", "Preço menor", "Transporte gratuito", "As aulas ficam gravadas significa que se graban."], ["Prezada equipe, solicito uma declaração de participação, não um certificado de aprovação. Se possível, enviem o documento em formato digital até sexta. Cordialmente, Beatriz."], ["Qual documento Beatriz solicita?", "Declaração de participação", "Certificado de aprovação", "Comprovante de pagamento", "La frase niega expresamente que solicite el certificado."], ["Qual é a preferência de Beatriz?", "Receber o arquivo digital", "Buscar o papel na escola", "Receber uma cópia impressa", "Em formato digital identifica el formato preferido."], ["Qual frase é mais adequada para um e-mail formal?", "Poderia confirmar o prazo?", "E aí, tá pronto?", "Cadê o papel?", "Poderia introduce una petición cortés."], ["Gosto ___ trabalhar em equipe.", "de", "por", "a", "Gostar conserva la preposición de."], ["Redacta un correo formal para solicitar un cambio de grupo. Incluye el motivo y una fecha para la respuesta.", "Compara las dos modalidades. Justifica tu elección y responde a la objeción de que la virtual cuesta más.", "Prezada equipe, gostaria de mudar para a turma virtual porque o horário presencial coincide com meu plantão. Poderiam responder até quinta? Agradeço a atenção."]], [["21", "Escutar e registrar"], ["Foi na terça que comecei a sentir um incômodo no ombro direito. Na quinta ficou mais forte. Não lembro a hora exata. Ontem minha irmã me acompanhou, mas quem falou com a equipe fui eu."], ["Quando começou o incômodo?", "Na terça", "Na quinta", "Ontem", "La fecha de inicio no coincide con la del empeoramiento."], ["Quem falou com a equipe?", "A própria pessoa", "A irmã", "Uma vizinha", "Fui eu identifica a quien dio el relato."], ["Exercício fictício de entrevista. A pessoa relata sono interrompido há cerca de duas semanas. Nega mudança no horário de trabalho. A frequência dos despertares não foi informada."], ["Qual dado permanece desconhecido?", "A frequência dos despertares", "A duração aproximada", "Se houve relato de sono interrompido", "Não foi informada no equivale a ausencia."], ["O que a pessoa negou?", "Mudança no horário de trabalho", "Despertares", "Dificuldade para dormir", "Nega se refiere únicamente al horario de trabajo."], ["Os ombros ___ quando levanto os braços.", "doem", "dói", "doeu", "El sujeto plural requiere doem."], ["___ duas semanas que isso começou. (fazer)", "Faz", "Fazem", "Fazemos", "El tiempo transcurrido usa fazer impersonal."], ["Resume solo el audio ficticio en tercera persona. Distingue inicio, empeoramiento y dato incierto. No propongas un diagnóstico.", "A partir del texto escrito, formula una pregunta abierta, aclara el dato que falta y confirma lo entendido.", "A pessoa relata incômodo no ombro direito desde terça-feira, com piora na quinta. Não recorda a hora exata."]], [["26", "Entrevista e seminário"], ["A entrevista foi antecipada de sexta para quarta. Embora o convite ainda mencione o auditório, a primeira etapa será por vídeo. Somente quem passar para a segunda fase deverá comparecer pessoalmente. O link chega na véspera."], ["Quando deve chegar o link?", "Na terça", "Na quinta", "Na sexta", "Na véspera es el día anterior al miércoles."], ["Quem precisa comparecer pessoalmente?", "Quem avançar à segunda etapa", "Todos na primeira etapa", "Apenas quem mora fora", "Somente limita la asistencia presencial a la segunda etapa."], ["Em um projeto fictício, doze estudantes escolheram participar de rodas de conversa. Ao final, relataram maior confiança para falar. Não houve grupo de comparação nem avaliação externa de fluência. Os autores descrevem percepções dos participantes, não uma prova de eficácia."], ["O que os participantes relataram?", "Mais confiança", "Fluência comprovada", "Melhores notas oficiais", "El resultado es una percepción de los participantes."], ["Qual conclusão respeita o texto?", "Faltam dados para atribuir causalidade.", "O projeto funciona para todos.", "Uma banca mediu a fluência.", "No hubo grupo de comparación ni evaluación externa."], ["Se eu ___ tempo, vou revisar a apresentação.", "tiver", "tenho", "ter", "Para una condición futura posible se usa tiver."], ["Embora a amostra ___ pequena, o relato é útil.", "seja", "é", "ser", "Embora suele introducir subjuntivo."], ["Redacta un resumen académico con el resultado observado, dos limitaciones y una conclusión prudente.", "En una entrevista, presenta una experiencia docente ficticia, explica qué aprendiste y cómo adaptarías tu presentación a una videollamada.", "Os participantes relataram maior confiança. Como não houve grupo de comparação nem avaliação externa, os dados não comprovam que a atividade aumentou a fluência."]]]
nav.push('Simulacros');paths.push('M5 3H19V21H5ZM8 8H16M8 12H16M8 16H13')
let attempts=[],examTick
function validTests(xs){return Array.isArray(xs)&&xs.every(x=>x&&Number.isInteger(x.id)&&x.id>=0&&x.id<6&&Number.isSafeInteger(x.start)&&x.start>0&&x.start<8640000000000000&&typeof x.closed==='boolean'&&typeof x.text==='string'&&x.text.length<=5000&&typeof x.read==='boolean'&&Array.isArray(x.a)&&x.a.length<=6&&Array.isArray(x.self)&&x.self.length<=4&&[...x.a,...x.self].every(k=>k==null||[0,1,2].includes(k)))}
try{let prev=JSON.parse(falaStorage.getItem('falaTests'));if(validTests(prev))attempts=prev}catch{}
function left(x,now=Date.now()){return Math.max(0,Math.ceil((x.start+2700000-now)/1000))}
function correctPos(id,j){return [1,2,0,2,1,0][(j+id)%6]}
function gradeTest(x){let auto=0;for(let j=0;j<6;j++)if(x.a[j]===correctPos(x.id,j))auto+=2
 let ready=[0,1,2,3].every(j=>Number.isInteger(x.self[j]))
 return {auto,ready,total:ready?auto+x.self.reduce((a,b)=>a+b,0):null}}
function timerText(x){let t=left(x);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
function settle(x){if(!x.closed&&!left(x)){x.closed=true;save()}return x.closed}
function examHome(){
 attempts.forEach(settle)
 A.innerHTML='<h1>Simulacros</h1><button class=cta onclick="advancedHome()">Simulacros integrales ampliados</button><p>Seis pruebas internas de portugués brasileño. No equivalen a una certificación oficial.</p><article><strong>45 minutos · 20 puntos</strong><p>Escucha, lectura y gramática: 12 puntos automáticos. Escritura y voz: 8 puntos por autoevaluación después de entregar.</p><p>Al iniciar, el reloj sigue aunque cierres la app. Al vencer, se bloquean las respuestas. No se guardan grabaciones en los respaldos.</p><button onclick="say(\'Hoje vamos praticar português.\')">▶ Probar voz antes de empezar</button><p id=voiceNote role=status></p></article>'
 let running=attempts.findIndex(x=>!x.closed)
 tests.forEach((t,id)=>{
 let history=attempts.map((x,k)=>[x,k]).filter(([x])=>x.id===id).reverse()
 let a=document.createElement('article')
 a.innerHTML='<strong>Semana '+t[0][0]+'</strong><h3>'+t[0][1]+'</h3>'+(running<0?'<button class=cta onclick="beginTest('+id+')">Iniciar · 45 min</button>':running>=0&&attempts[running].id===id?'<button class=cta onclick="go(12,'+running+')">Retomar · '+timerText(attempts[running])+'</button>':'')+history.filter(([x])=>x.closed).map(([x,k])=>'<button class=row onclick="go(12,'+k+')">'+new Date(x.start).toLocaleString('es-PE')+' · '+(gradeTest(x).ready?gradeTest(x).total+'/20':'Completar rúbrica')+(x.read?' · con texto':'')+'</button>').join('')
 A.append(a)
 })
 if(running>=0){A.insertAdjacentHTML('afterbegin','<button class=row onclick="go(12,'+running+')">Continuar prueba activa →</button>');examTick=setInterval(()=>{if(settle(attempts[running]))go(12)},1000)}
}
function beginTest(id){if(attempts.some(x=>!settle(x)))return go(12)
 attempts.push({id,start:Date.now(),a:[],text:'',self:[],closed:false,read:false});save();go(12,attempts.length-1)}
function testPage(k){
 if(k<0)return examHome()
 let x=attempts[k],t=tests[x.id],closed=settle(x),qs=[t[2],t[3],t[5],t[6],t[7],t[8]]
 function guard(){if(!left(x)){go(12,k);return false}return true}
 function block(j){
 let [q,a,b,c,why]=qs[j],pos=correctPos(x.id,j),opts=[b,c];opts.splice(pos,0,a)
 return '<article><b>'+q+'</b>'+opts.map((o,v)=>'<label><input type=radio name="e'+j+'" value="'+v+'" '+(x.a[j]===v?'checked ':'')+(closed?'disabled':'')+'> '+o+'</label>').join('')+(closed?'<p class=result>'+(x.a[j]===pos?'Correcto. ':x.a[j]==null?'Sin responder. ':'Revisa. ')+a+' · '+why+'</p>':'')+'</article>'
 }
 A.innerHTML='<button onclick="go(12)">← Simulacros</button><h1>'+t[0][1]+'</h1>'+(closed?'<article id=points></article>':'<div class="line examclock"><b id=clock></b><button onclick="submitTest('+k+')">Entregar</button></div>')+
 '<h2>Escucha · 8 min</h2><button class=cta id=playTest>▶ Reproducir</button><p id=voiceNote role=status></p><div id=scriptTest></div>'+block(0)+block(1)+'<h2>Lectura · 8 min</h2><article lang=pt-BR>'+t[4][0]+'</article>'+block(2)+block(3)+'<h2>Gramática · 5 min</h2>'+block(4)+block(5)+
 '<h2>Escritura · 14 min</h2><p>'+t[9][0]+'</p><textarea aria-label="Producción escrita" rows=6 maxlength=5000 '+(closed?'readonly':'')+'></textarea>'+(closed?'<details><summary>Comparar con un ejemplo</summary>'+t[9][2]+'</details>':'')+'<h2>Expresión oral · 10 min</h2><p>'+t[9][1]+'</p>'+(closed?'<article id=rubric></article>':recorder+'<p>Responde en voz alta antes de entregar. Si grabaste, escucha o descarga la toma antes de salir.</p><button class=cta onclick="submitTest('+k+')">Entregar simulacro</button>')
 let box=A.querySelector('textarea'),trans=A.querySelector('#scriptTest');box.value=x.text
 A.querySelector('#playTest').onclick=()=>say(t[1][0])
 function script(){trans.innerHTML='<article lang=pt-BR>'+t[1][0]+'</article>'}
 if(closed||x.read)script();else{trans.innerHTML='<button>Usar texto en vez de audio · se registrará como apoyo</button>';trans.querySelector('button').onclick=()=>{if(guard()){x.read=true;save();script()}}}
 if(!closed){
 box.oninput=()=>{if(guard()){x.text=box.value;save()}}
 A.querySelectorAll('input[type=radio]').forEach(b=>b.onchange=()=>{if(guard()){x.a[Number(b.name.slice(1))]=Number(b.value);save()}})
 function tick(){if(guard())A.querySelector('#clock').textContent='Tiempo restante · '+timerText(x)}
 examTick=setInterval(tick,1000);tick();return}
 let rub=A.querySelector('#rubric')
 rub.innerHTML='<h3>Autoevaluación · 8 puntos</h3><p>0 = no realizado o insuficiente · 1 = parcial o con ayuda · 2 = completo y autónomo. Si no hablaste, asigna cero en los dos criterios orales.</p>'+['Escritura: respondí a todos los puntos','Escritura: ordené las ideas con frases claras','Voz: cumplí la consigna sin leer','Voz: pronuncié con claridad y continuidad'].map((l,j)=>'<label>'+l+'<select '+(j<2&&!x.text.trim()?'disabled':'')+'><option value="">Elegir</option>'+[0,1,2].map(v=>'<option '+(x.self[j]===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>').join('')+'<div id=totalTest role=status></div><button class=cta onclick="go(12)">Ver historial</button>'
 function result(){
 let g=gradeTest(x),label=(g.ready?'<h2>'+g.total+' / 20</h2>':'<h3>Falta completar la rúbrica</h3>')+'Corrección automática: '+g.auto+'/12'+(g.ready?' · Autoevaluación: '+(g.total-g.auto)+'/8':'')+(x.read?'<p>Se utilizó apoyo escrito en la escucha.</p>':'')
 A.querySelector('#points').innerHTML=label+'<p>'+['Escucha','Lectura','Gramática'].map((s,j)=>s+' '+[2*j,2*j+1].reduce((sum,z)=>sum+(x.a[z]===correctPos(x.id,z)?2:0),0)+'/4').join(' · ')+'</p><button onclick="document.querySelector(\'#rubric\').scrollIntoView()">Ir a la rúbrica ↓</button>'
 A.querySelector('#totalTest').innerHTML=label
 }
 rub.querySelectorAll('select').forEach((sel,j)=>{if(sel.disabled){sel.value='0';x.self[j]=0}sel.onchange=()=>{x.self[j]=sel.value===''?null:Number(sel.value);save();result()}})
 save();result()
}
function submitTest(k){
 let x=attempts[k];if(settle(x))return go(12,k)
 if(!confirm('¿Entregar ahora? Se bloquearán las respuestas y se descartará la toma de voz no descargada. Las preguntas en blanco valen cero.'))return
 x.closed=true;if(x.text.trim()||x.a.some(a=>a!=null))track(1);save();go(12,k)
}

const groups=[['Mi curso',[0,1,7,2]],['Práctica',[4,5,6,11,9,12]],['Consulta',[8,10,3]]]
const pathMap=[0,1,2,3,13,4,6,14,7,10,11,12,13]
const navPaths=[paths[0],paths[1],paths[2],paths[3],'M4 5h13v15H4zM8 2h12v15M8 10h5M8 14h3',paths[4],paths[6],'M6 6a2 2 0 1 1 0-4a2 2 0 1 1 0 4M18 22a2 2 0 1 1 0-4a2 2 0 1 1 0 4M6 6v2q0 4 5 4h2q5 0 5 4v2',paths[7],paths[10],paths[11],paths[12],paths[13]]
// Metadata only. Course packages cannot register callbacks, routes or executable rules.
const Courses=(()=>{
 const id=/^[a-z][a-z0-9-]{1,63}$/
 const version=/^(0|[1-9]\d{0,3})\.(0|[1-9]\d{0,3})\.(0|[1-9]\d{0,3})$/
 const current={
  courseId:'fala-pt-br',name:'Português brasileiro',description:'Curso de seis meses para hispanohablantes',
  version:'2.0.0',instruction:'es',target:'pt-BR',locale:'pt-BR',category:'idiomas',level:'progresivo',
  duration:156,skills:['listening','reading','grammar','vocabulary','writing','speaking','interaction','medical','pronunciation'],
  requires:[],resources:['audio','pdf'],status:'embedded',minimum:'2.0.0',licenses:['pending-review'],
  language:{recognition:'pt-BR',synthesis:'pt-BR',normalization:'NFC',accents:'preserve',
   correction:'pt-br',vocabulary:'pt-br',pronunciation:'pt-br',grammar:'pt-br'}
 }
 const fields=(obj,model)=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).length===Object.keys(model).length&&Object.keys(model).every(k=>Object.hasOwn(obj,k))
 const str=x=>typeof x==='string'&&!!x.trim()&&x.length<=512
 const lang=x=>str(x)&&/^[a-z]{2,3}(-[A-Z]{2})?$/.test(x)
 function validate(m){
  if(!fields(m,current)||!fields(m.language,current.language))throw Error('Campos de manifiesto')
  for(const k of Object.keys(current))if(typeof current[k]==='string'&&!str(m[k]))throw Error(k)
  if(!id.test(m.courseId)||!version.test(m.version)||!version.test(m.minimum)||m.minimum.split('.').map(Number).reduce((a,b)=>a*10000+b,0)>300000000)throw Error('Versión incompatible')
  if(!['embedded','draft','test'].includes(m.status)||!Number.isSafeInteger(m.duration)||m.duration<1||m.duration>500)throw Error('Estado o duración')
  for(const k of ['skills','requires','resources','licenses']){
   const a=m[k]
   if(!Array.isArray(a)||a.length>500||a.some(x=>!str(x)||!id.test(x))||new Set(a).size!==a.length)throw Error(k)
  }
  if(!m.skills.length||!m.licenses.length||m.requires.includes(m.courseId))throw Error('Dependencias')
  const l=m.language
  if(![m.instruction,m.target,m.locale,l.recognition,l.synthesis].every(lang)||l.normalization!=='NFC'||l.accents!=='preserve')throw Error('Idioma')
  for(const k of ['correction','vocabulary','pronunciation','grammar'])if(l[k]!=='generic'&&!(m.target==='pt-BR'&&l[k]==='pt-br'))throw Error(k)
  return m
 }
 function freeze(o){
  for(const x of Object.values(o))if(x&&typeof x==='object')freeze(x)
  return Object.freeze(o)
 }
 function registry(initial){
  const entries=new Map()
  function register(m){
   validate(m)
   if(entries.has(m.courseId)||m.requires.some(k=>!entries.has(k)))throw Error('Curso duplicado o requisito ausente')
   entries.set(m.courseId,freeze(JSON.parse(JSON.stringify(m))))
  }
  register(initial)
  return {register,list:()=>[...entries.values()],get:k=>entries.get(k)}
 }
 const catalog=registry(current)
 const domains=['sessions','assessments','skills','history','reviews','vocabulary','recordings','plans','analytics','statements','preferences']
 function scope(profile,course,domain){
  if(!str(profile)||!str(course)||!id.test(course)||!domains.includes(domain))throw Error('Ámbito inválido')
  return 'fala-course-v1:'+JSON.stringify([profile,course,domain])
 }
 // Preview adapter only. Production storage retains the legacy course layout.
 function preview(storage,profile,manifest,sessions){
  validate(manifest)
  if(manifest.status==='embedded'||manifest.courseId===current.courseId)throw Error('Curso reservado')
  const key=scope(profile,manifest.courseId,'sessions')
  const index=new Map(sessions.map((row,i)=>[row.id,i]))
  const raw=storage.getItem(key)
  const state=raw===null?{schema:1,version:manifest.version,last:sessions[0].id,completed:[]}:JSON.parse(raw)
  if(state.schema!==1||state.version!==manifest.version||!index.has(state.last)||
     !Array.isArray(state.completed)||!state.completed.every(k=>index.has(k)))throw Error('Migración requerida')
  function currentSession(){return sessions[index.get(state.last)]}
  function move(id,complete=false){
   if(!index.has(id))throw Error('Sesión desconocida')
   const next={...state,last:id,completed:complete?[...new Set([...state.completed,state.last])]:state.completed}
   storage.setItem(key,JSON.stringify(next))
   Object.assign(state,next)
   return currentSession()
  }
  return {currentSession,move,completed:()=>state.completed.slice()}
 }
 return Object.freeze({preview,current:catalog.get(current.courseId),validate,registry,scope,list:catalog.list})
})()

// Shared by the Node authoring CLI and the offline application.
const CourseContract=Courses=>{
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const max=32*1024*1024
const curriculum=(()=>{
const line=x=>typeof x==='string'&&x.trim().length>0&&x.length<=4000&&!/[<>\x00-\x08]/.test(x)
const fields=(r,keys)=>r&&typeof r==='object'&&Object.keys(r).length===keys.length&&keys.every(k=>Object.hasOwn(r,k))
function validate(data,ids){
 const c=data.curriculum
 check(fields(c,['method','instructions','modules','grammar','readings','conversations'])&&line(c.method)&&line(c.instructions),'Currículo')
 const sessions=new Set(data.sessions.map(s=>s.id)),assigned=new Set()
 for(const key of ['modules','grammar','readings','conversations']){
  check(Array.isArray(c[key])&&c[key].length<=5000,key)
  for(const r of c[key]){
   check(line(r?.id)&&/^[a-z][a-z0-9-]{1,63}$/.test(r.id)&&!ids.has(r.id),'ID curricular')
   ids.add(r.id)
   if(key==='modules'){
    check(fields(r,['id','level','week','objective','sessions'])&&line(r.level)&&line(r.objective)&&Number.isSafeInteger(r.week)&&r.week>0&&r.week<=500&&Array.isArray(r.sessions)&&r.sessions.length,r.id)
    for(const id of r.sessions){
     check(sessions.has(id)&&!assigned.has(id),'Sesión desconocida o duplicada')
     assigned.add(id)
    }
   }else{
    check(sessions.has(r.session),'Sesión de recurso')
    if(key==='conversations')check(fields(r,['id','session','turns'])&&Array.isArray(r.turns)&&r.turns.length>=2&&r.turns.length<=100&&r.turns.every(line),r.id)
    else check(fields(r,['id','session','title','body'])&&line(r.title)&&line(r.body),r.id)
   }
  }
 }
 check(assigned.size===sessions.size,'Sesiones sin módulo')
}
return {validate}
})()
const names=['manifest','competencies','sessions','assessments','vocabulary','licenses']
const exact=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k))
const text=x=>typeof x==='string'&&x.trim()&&x.length<=4000&&!/[<>\x00-\x08]/.test(x)
const norm=x=>x.normalize('NFC').toLowerCase().trim().replace(/\s+/g,' ')
const unique=a=>new Set(a).size===a.length
const list=a=>Array.isArray(a)&&a.length>0&&a.length<=5000
function validate(data,media={},available=[Courses.current]){
 check(exact(data,data.lab?[...names,'curriculum','lab']:data.curriculum?[...names,'curriculum']:names),'Archivos de datos')
 const m=Courses.validate(data.manifest)
 check(!/[<>]/.test(JSON.stringify(m)),'Metadatos no permitidos')
 check(m.status!=='embedded'&&m.courseId!==Courses.current.courseId,'Curso reservado')
 check(m.requires.every(id=>available.some(x=>x.courseId===id)),'Requisito ausente')
 const ids=new Set(),prompts=new Set(),terms=new Set()
 function rows(group,fields,fn){
  check(list(data[group]),group)
  for(const r of data[group]){
   check(exact(r,['id',...fields])&&text(r.id)&&/^[a-z][a-z0-9-]{1,63}$/.test(r.id)&&!ids.has(r.id),group+' ID o campos')
   ids.add(r.id)
   fn(r)
  }
 }
 rows('competencies',['name'],r=>check(m.skills.includes(r.id)&&text(r.name),r.id))
 rows('licenses',['notice'],r=>check(m.licenses.includes(r.id)&&text(r.notice),r.id))
 check(data.competencies.length===m.skills.length&&data.licenses.length===m.licenses.length,'Referencias del manifiesto')
 rows('vocabulary',['term','meaning'],r=>{
  check(text(r.term)&&text(r.meaning)&&!terms.has(norm(r.term)),r.id)
  terms.add(norm(r.term))
 })
 check(exact(media,m.resources),'Multimedia')
 let total=0
 for(const [key,b] of Object.entries(media)){
  check(b instanceof Uint8Array&&b.length>=4&&b.length<=8*1024*1024&&
    ((b[0]===73&&b[1]===68&&b[2]===51)||(b[0]===255&&(b[1]&224)===224)),key+' MP3')
  total+=b.length
 }
 check(total<=max,'Tamaño')
 rows('assessments',['skill','prompt','options','answer','why','audio'],q=>{
  check(text(q.prompt)&&text(q.why)&&m.skills.includes(q.skill)&&!prompts.has(norm(q.prompt)),q.id)
  prompts.add(norm(q.prompt))
  check(Array.isArray(q.options)&&q.options.length>=2&&q.options.length<=8&&q.options.every(text)&&unique(q.options.map(norm)),q.id+' opciones')
  check(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,q.id+' respuesta')
  check(q.audio===null||typeof q.audio==='string'&&m.resources.includes(q.audio),q.id+' audio')
 })
 const tasks=new Set(data.assessments.map(q=>q.id)),used=new Set()
 rows('sessions',['title','activities'],s=>{
  check(text(s.title)&&list(s.activities)&&unique(s.activities)&&s.activities.every(x=>tasks.has(x)),s.id)
  s.activities.forEach(x=>used.add(x))
 })
 check(data.sessions.length===m.duration&&tasks.size===used.size,'Sesiones o actividades huérfanas')
 if(data.curriculum)curriculum.validate(data,ids)
 if(data.lab){
  check(m.minimum==='3.0.0'&&data.curriculum&&list(data.lab)&&data.lab.length<=100,'Laboratorio')
  const sessions=new Set(data.sessions.map(x=>x.id))
  for(const scenario of data.lab){
   check(exact(scenario,['id','session','objective','context','steps','checklist',...(Object.hasOwn(scenario,'practice')?['practice']:[])])&&
    typeof scenario.id==='string'&&/^[a-z][a-z0-9-]{1,63}$/.test(scenario.id)&&!ids.has(scenario.id)&&sessions.has(scenario.session)&&
    text(scenario.objective)&&text(scenario.context)&&list(scenario.steps)&&scenario.steps.length<=50&&
    list(scenario.checklist)&&scenario.checklist.length<=30&&scenario.checklist.every(text),'Estación de práctica')
   ids.add(scenario.id)
   if(Object.hasOwn(scenario,'practice')){
    check(list(scenario.practice)&&scenario.practice.length<=100,'Práctica')
    for(const q of scenario.practice){
     check(exact(q,['id','type','skill','prompt','options','answer','alternatives','why'])&&
      typeof q.id==='string'&&/^[a-z][a-z0-9-]{1,63}$/.test(q.id)&&!ids.has(q.id)&&m.skills.includes(q.skill)&&
      text(q.prompt)&&text(q.why)&&!prompts.has(norm(q.prompt)),'Actividad de laboratorio')
     ids.add(q.id);prompts.add(norm(q.prompt))
     check([q.options,q.alternatives].every(a=>Array.isArray(a)&&a.length<=12&&a.every(text)&&unique(a.map(norm))),'Opciones de laboratorio')
     if(['multiple','match','order'].includes(q.type)){
      check(q.options.length>=2&&list(q.answer)&&unique(q.answer)&&q.answer.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length),'Clave de actividad')
      check(q.type==='multiple'||q.answer.length===q.options.length,'Permutación incompleta')
      check(q.alternatives.length===(q.type==='match'?q.options.length:0),'Columna de emparejamiento')
     }else{
      check(['gap','short','writing','case','oral','interaction'].includes(q.type)&&!q.options.length&&text(q.answer),'Modalidad de práctica')
      check(!q.alternatives.map(norm).includes(norm(q.answer)),'Respuesta duplicada')
     }
    }
   }
   const reachable=new Set([0])
   for(const [i,step] of scenario.steps.entries()){
    check(reachable.has(i)&&exact(step,['speaker','line','choices'])&&text(step.speaker)&&text(step.line)&&
     list(step.choices)&&step.choices.length<=8&&unique(step.choices.map(c=>norm(c.text))),'Paso de diálogo')
    for(const c of step.choices){
     check(exact(c,['text','feedback','next'])&&text(c.text)&&text(c.feedback)&&
      (c.next===null||Number.isInteger(c.next)&&c.next>i&&c.next<scenario.steps.length),'Rama inválida')
     if(c.next!==null)reachable.add(c.next)
    }
   }
  }
 }
 return {courseId:m.courseId,sessions:m.duration,assessments:tasks.size,vocabulary:terms.size,bytesAudio:total}
}
return {names,exact,validate,max}
}
if(typeof module!=="undefined" && module.exports)module.exports=CourseContract

// A package is data, never a script, DOM fragment, URL, or filesystem path.
const CourseRuntime=(()=>{
 const {names,exact,validate,max}=CourseContract(Courses)
 const pt=Courses.current.courseId
 const ensure=(ok,msg)=>{if(!ok)throw Error(msg)}
 const rank=v=>v.split('.').reduce((n,x)=>n*10000+Number(x),0)
 const parse=bytes=>{
  const raw=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes)
  const o=JSON.parse(raw)
  ensure(JSON.stringify(o)===raw,'JSON no canónico o claves repetidas')
  return o
 }
 async function sha(bytes){
  const hash=await crypto.subtle.digest('SHA-256',bytes)
  return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')
 }
 async function decode(blob,available=[Courses.current]){
  ensure(blob.size>0&&blob.size<=max,'El paquete debe ocupar entre 1 byte y 32 MiB')
  const raw=await blob.arrayBuffer(),o=parse(raw)
  ensure(exact(o,['format','files','sha256'])&&[1,2,3].includes(o.format)&&o.files&&typeof o.files==='object'&&!Array.isArray(o.files),'Formato .fala requerido')
  const keys=Object.keys(o.files)
  ensure(keys.length<=508&&exact(o.sha256,keys),'Inventario inválido')
  const data={},media=Object.create(null)
  for(const k of keys){
   const json=names.some(x=>x+'.json'===k)||o.format>=2&&k==='curriculum.json'||o.format===3&&k==='lab.json'
   ensure(json||/^[a-z][a-z0-9-]{1,63}\.mp3$/.test(k),'Tipo o ruta no admitida')
   const value=o.files[k]
   ensure(typeof value==='string'&&value.length<=4*Math.ceil((json?1:8)*1048576/3),'Archivo demasiado grande')
   const binary=atob(value),b=new Uint8Array(binary.length)
   for(let i=0;i<b.length;i++)b[i]=binary.charCodeAt(i)
   ensure(btoa(binary)===value&&await sha(b)===o.sha256[k],'Integridad SHA-256 incorrecta')
   if(json){
    ensure(b.length<=1048576,'JSON demasiado grande')
    data[k.slice(0,-5)]=parse(b)
   }else media[k.slice(0,-4)]=b
  }
  ensure((o.format>=2)===!!data.curriculum&&(o.format===3)===!!data.lab,'Versión curricular')
  validate(data,media,available)
  return {data,media,bytes:blob.size,hash:await sha(raw)}
 }
 const identity=data=>Object.fromEntries(['sessions','assessments','competencies','vocabulary'].map(k=>[k,data[k].map(x=>x.id)]))
 const empty=()=>({schema:1,active:pt,courses:[],minutes:30})
 function validatePlan(p){
  ensure(exact(p,['goal','priority','days'])&&Number.isInteger(p.goal)&&p.goal>=1&&p.goal<=480&&
   Number.isInteger(p.priority)&&p.priority>=1&&p.priority<=5&&Array.isArray(p.days)&&new Set(p.days).size===p.days.length&&
   p.days.every(n=>Number.isInteger(n)&&n>=0&&n<=6),'Plan de portugués inválido')
  return p
 }
 function transition(old,op,id,pack){
  const index=JSON.parse(JSON.stringify(old))
  const row=index.courses.find(x=>x.manifest.courseId===id)
  const available=k=>k===pt||index.courses.some(x=>x.manifest.courseId===k&&!x.archived)
  if(op==='install'){
   const {manifest:m}=pack.data,ids=identity(pack.data)
   ensure(m.courseId===id&&id!==pt&&m.requires.every(available),'Requisito no instalado')
   if(row){
    ensure(!row.examActive,'Termina el examen antes de actualizar')
    ensure(rank(m.version)>rank(row.manifest.version),'Versión duplicada o anterior')
    ensure(['target','instruction'].every(k=>m[k]===row.manifest[k])&&JSON.stringify(m.requires)===JSON.stringify(row.manifest.requires),'Cambio incompatible de idioma o dependencias')
    for(const [k,list] of Object.entries(row.ids)){
     const next=new Set(ids[k])
     ensure(list.every(x=>next.has(x)),'Actualización incompatible. Faltan identificadores de '+k)
    }
   }
   const associations=pack.data.assessments.map(q=>[q.id,q.skill])
   const skills=new Map(associations)
   ensure((row?.associations||[]).every(([key,skill])=>skills.get(key)===skill),'Una actividad cambió de competencia')
   const history=[...(row?.history||[]),{version:m.version,at:Date.now(),hash:pack.hash,bytes:pack.bytes,notes:m.description}]
   const entry={licenses:pack.data.licenses,manifest:m,ids,associations,history,archived:false}
   if(row)Object.assign(row,entry)
   else index.courses.push(entry)
  }else if(op==='select'){
   ensure(available(id),'Curso no instalado')
   index.active=id
  }else if(op==='archive'){
   ensure(row&&!row.examActive,'Termina el examen antes de archivar')
   ensure(row&&!index.courses.some(x=>!x.archived&&x.manifest.requires.includes(id)),'Otro curso requiere este curso')
   row.archived=true
   if(index.active===id)index.active=pt
  }else if(op==='recover'){
   ensure(row&&row.manifest.requires.every(available),'Recupera primero los requisitos')
   row.archived=false
  }else if(op==='goal'){
   ensure(Number.isInteger(id)&&id>=5&&id<=480,'Objetivo de 5 a 480 minutos')
   index.minutes=id
  }else throw Error('Operación desconocida')
  return index
 }
 function database(profile){
  ensure(typeof profile==='string'&&profile,'Perfil requerido')
  const ready=new Promise((resolve,reject)=>{
   const req=indexedDB.open('fala-local-courses',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('records')
   req.onerror=()=>reject(req.error)
   req.onsuccess=()=>{req.result.onversionchange=()=>req.result.close();resolve(req.result)}
  })
  const key=(...parts)=>[1,profile,...parts]
  async function transaction(mode,action){
   const db=await ready
   return new Promise((resolve,reject)=>{
    const tx=db.transaction('records',mode),store=tx.objectStore('records')
    let answer,error
    tx.oncomplete=()=>resolve(answer)
    tx.onabort=()=>reject(error||tx.error||Error('No se guardaron los cambios'))
    const read=(k,fn)=>{
     const r=store.get(k)
     r.onsuccess=()=>{try{fn(r.result)}catch(e){error=e;tx.abort()}}
    }
    read(key(),value=>action(value||empty(),store,read,v=>{answer=v}))
   })
  }
  const list=()=>transaction('readonly',(idx,s,r,done)=>done(idx))
  const update=(op,id,pack,blob)=>transaction('readwrite',(idx,s,r,done)=>{
   const next=transition(idx,op,id,pack)
   if(op==='install')s.add(blob,key(id,'package',pack.data.manifest.version))
   s.put(next,key());done(next)
  })
  async function install(file,approve){
   ensure(file.size<=max,'Máximo 32 MiB')
   const quota=await navigator.storage?.estimate?.()
   if(quota)ensure(quota.quota-quota.usage>file.size*2,'Espacio insuficiente')
   const idx=await list()
   const pack=await decode(file,[Courses.current,...idx.courses.filter(x=>!x.archived).map(x=>x.manifest)])
   const id=pack.data.manifest.courseId
   transition(idx,'install',id,pack)
   if(await approve(pack.data,pack.hash))return update('install',id,pack,file)
  }
  const load=(id,v)=>transaction('readonly',(idx,s,read,done)=>{
   const row=idx.courses.find(x=>x.manifest.courseId===id&&!x.archived)
   ensure(row,'Curso no disponible')
   const version=v||row.manifest.version
   read(key(id,'package',version),file=>done({file,idx,hash:row.history.find(x=>x.version===version).hash}))
  }).then(async({file,idx,hash})=>{
   const pack=await decode(file,[Courses.current,...idx.courses.map(x=>x.manifest)])
   ensure(pack.hash===hash,'La copia local cambió')
   return pack
  })
  const progress=(id,version,mutate,preferences=false)=>transaction(mutate?'readwrite':'readonly',(idx,s,read,done)=>{
   const row=idx.courses.find(x=>x.manifest.courseId===id)
   ensure(row&&version===row.manifest.version,'Curso actualizado. Vuelve a abrirlo.')
   read(key(id,'progress'),value=>{
    const state=value||{schema:1,completed:[],events:[],cards:[],words:[],goal:15,priority:1,days:[1,2,3,4,5]}
    if(mutate){
     ensure((preferences||idx.active===id)&&!row.archived,'Curso cambiado en otra ventana')
     mutate(state)
     row.examActive=!!state.exam
     if(!preferences)row.last=Date.now()
     row.completed=state.completed.length
     s.put(state,key(id,'progress'));s.put(idx,key())
    }
    done(state)
   })
  })
  // Collect metadata and immutable Blob references from one consistent snapshot.
  const snapshot=()=>transaction('readonly',(idx,s,read,done)=>{
   const rows=[],files=[]
   const meta={schema:1,active:idx.active,minutes:idx.minutes,rows}
   if(idx.ptPlan)meta.ptPlan=idx.ptPlan
   done({meta,files})
   for(const row of idx.courses){
    const id=row.manifest.courseId,version=row.manifest.version,i=rows.length
    rows.push({id,version,last:row.last||0,archived:row.archived,hash:row.history.at(-1).hash})
    read(key(id,'progress'),value=>{if(value)rows[i].state=value})
    read(key(id,'package',version),file=>{ensure(file,'Falta el paquete '+id);files[i]=file})
   }
  })
  const restore=bundle=>transaction('readwrite',(idx,s,read,done)=>{
   ensure(!idx.courses.length,'Destino ocupado')
   for(const [i,row] of bundle.meta.rows.entries()){
    s.add(bundle.files[i],key(row.id,'package',row.version))
    if(row.state)s.add(row.state,key(row.id,'progress'))
   }
   s.add(bundle.index,key())
  })
  const removePrior=(id,version)=>transaction('readwrite',(idx,s)=>{
   const row=idx.courses.find(x=>x.manifest.courseId===id)
   const h=row?.history.find(x=>x.version===version)
   ensure(h&&!h.removed&&row.manifest.version!==version&&!row.examActive,'No se puede retirar esta versión')
   s.delete(key(id,'package',version))
   h.removed=true
   s.put(idx,key())
  })
  const planPortuguese=p=>transaction('readwrite',(idx,s)=>{
   idx.ptPlan=validatePlan(p)
   s.put(idx,key())
  })
  return {planPortuguese,removePrior,snapshot,restore,list,install,load,progress,select:id=>update('select',id),archive:id=>update('archive',id),
   recover:id=>update('recover',id),goal:n=>update('goal',n)}
 }
 function validState(data,s){
  Education.validate(s,data,exact)
  const stamp=n=>Number.isSafeInteger(n)&&n>=0&&n<8640000000000000
  const range=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b
  const unique=(rows,key)=>Array.isArray(rows)&&new Set(rows.map(key)).size===rows.length
  const sessionIds=new Set(data.sessions.map(x=>x.id)),words=new Set(data.vocabulary.map(x=>x.id))
  const tasks=new Map(data.assessments.map(x=>[x.id,x.skill]))
  ensure(exact(s,['schema','completed','events','cards','words','goal','priority','days',...['favorites','drafts','notes','exam','exams','challenge'].filter(k=>Object.hasOwn(s,k))])&&s.schema===1&&
   range(s.goal,1,480)&&range(s.priority,1,5)&&unique(s.days,x=>x)&&s.days.every(n=>range(n,0,6))&&
   unique(s.completed,x=>x)&&s.completed.every(id=>sessionIds.has(id)),'Progreso o agenda inválidos')
  ensure(unique(s.words,w=>w.id)&&s.words.every(w=>exact(w,['id','term','meaning'])&&/^private:[a-f0-9]{32}$/.test(w.id)&&
   typeof w.term==='string'&&w.term.length<=120&&typeof w.meaning==='string'&&w.meaning.length<=500),'Diccionario inválido')
  for(const w of s.words)words.add(w.id)
  if(Object.hasOwn(s,'favorites'))ensure(unique(s.favorites,x=>x)&&s.favorites.every(k=>words.has(k)),'Favoritos inválidos')
  if(Object.hasOwn(s,'drafts'))ensure(unique(s.drafts,x=>x.session)&&s.drafts.every(x=>exact(x,['session','text'])&&sessionIds.has(x.session)&&typeof x.text==='string'&&x.text.length<=4000),'Borradores inválidos')
  ensure(unique(s.cards,c=>c.id)&&s.cards.every(c=>exact(c,['id','due','level'])&&words.has(c.id)&&stamp(c.due)&&range(c.level,0,6)),'Fichas inválidas')
  ensure(unique(s.events,e=>e.id)&&s.events.every(e=>/^[a-f0-9]{32}$/.test(e.id)&&stamp(e.at)&&(
   e.measure==='objective'&&exact(e,['id','at','item','measure','skill','topic','ok',...(Object.hasOwn(e,'ms')?['ms']:[])])&&range(e.ms??0,0,300000)&&tasks.has(e.item)&&tasks.get(e.item)===e.skill&&e.topic===e.skill&&typeof e.ok==='boolean'||
   e.measure==='self'&&exact(e,['id','at','item','measure','known','due'])&&words.has(e.item)&&typeof e.known==='boolean'&&stamp(e.due))),'Historial inválido')
 }
 async function verifySnapshot(meta,files){
  ensure(exact(meta,['schema','active','minutes','rows',...(Object.hasOwn(meta,'ptPlan')?['ptPlan']:[])])&&meta.schema===1&&Array.isArray(meta.rows)&&meta.rows.length===files.length&&files.length<=100,'Índice de cursos inválido')
  let index=transition(empty(),'goal',meta.minutes)
  if(Object.hasOwn(meta,'ptPlan'))index.ptPlan=validatePlan(meta.ptPlan)
  for(const [i,row] of meta.rows.entries()){
   ensure(typeof row.archived==='boolean'&&Number.isSafeInteger(row.last)&&row.last>=0&&!index.courses.some(r=>r.manifest.courseId===row.id),'Curso duplicado o inválido')
   const pack=await decode(files[i],[Courses.current,...index.courses.map(x=>x.manifest)])
   ensure(pack.hash===row.hash&&pack.data.manifest.version===row.version,'Paquete de otra versión')
   index=transition(index,'install',row.id,pack)
   if(Object.hasOwn(row,'state'))validState(pack.data,row.state)
   Object.assign(index.courses.at(-1),{last:row.last,completed:row.state?.completed.length||0,examActive:!!row.state?.exam})
  }
  for(const row of meta.rows.slice().reverse())if(row.archived)index=transition(index,'archive',row.id)
  return {index:transition(index,'select',meta.active),meta,files}
 }
 async function subset(bundle,ids,exclude=[]){
  const selected=new Set(ids)
  const {meta,files,index}=bundle
  for(const row of index.courses.slice().reverse()){
   if(selected.has(row.manifest.courseId))for(const id of row.manifest.requires)selected.add(id)
  }
  const keep=(_,i)=>selected.has(meta.rows[i].id)
  const rows=JSON.parse(JSON.stringify(meta.rows.filter(keep)))
  for(const {state:s} of rows){
   if(!s)continue
   if(exclude.includes('private')){
    delete s.notes;delete s.drafts
   }
   if(exclude.includes('assessment')){
    delete s.exam;delete s.exams
    s.events=s.events.filter(e=>e.measure!=='objective')
   }
   if(exclude.includes('cards')){
    s.cards=[];delete s.favorites
    s.events=s.events.filter(e=>e.measure==='objective')
   }
   if(exclude.includes('progress'))s.completed=[]
  }
  return verifySnapshot({...meta,active:selected.has(meta.active)?meta.active:pt,rows},files.filter(keep))
 }
 // Local preparation only. A series is the opaque profile link, never an email.
 // Merge monotonic facts only. Mutable schedules and private material stay local.
 function reconcile(pack,series,state,remote=[]){
  const {data,hash}=pack,m=data.manifest
  ensure(/^[a-f0-9]{32}$/.test(series)&&/^[a-f0-9]{64}$/.test(hash),'Vínculo o paquete inválido')
  ensure(!state.exam,'Examen en curso')
  validState(data,state)
  const header={schema:'fala-course-progress-1',series,course:m.courseId,version:m.version,hash}
  const completed=new Set(state.completed),events=new Map()
  function add(e){
   const {id,at,skill,item,ok}=e
   const safe={id,at,skill,item,ok,measure:'objective',topic:skill}
   const prev=events.get(id)
   ensure(!prev||JSON.stringify(prev)===JSON.stringify(safe),'Conflicto de intento. Conserva ambas copias.')
   events.set(id,safe)
  }
  for(const e of state.events)if(e.measure==='objective')add(e)
  for(const r of remote){
   ensure(exact(r,[...Object.keys(header),'completed','events'])&&Object.keys(header).every(k=>r[k]===header[k]),'Perfil, paquete o protocolo incompatible')
   ensure(Array.isArray(r.events)&&r.events.every(e=>exact(e,['id','at','skill','item','ok','measure','topic'])&&e.measure==='objective'),'Campos remotos no permitidos')
   validState(data,{schema:1,goal:1,priority:1,days:[],words:[],cards:[],completed:r.completed,events:r.events})
   for(const id of r.completed)completed.add(id)
   for(const e of r.events)add(e)
  }
  const payload={...header,completed:[...completed].sort(),events:[...events.values()].sort((a,b)=>a.at-b.at||(a.id<b.id?-1:1))}
  ensure(JSON.stringify(payload).length<=4000000,'Progreso excesivo')
  const seen=new Set(state.events.map(e=>e.id))
  const next={...state,completed:payload.completed.slice(),events:state.events.concat(payload.events.filter(e=>!seen.has(e.id)))}
  ensure(!state.events.some(e=>e.measure!=='objective'&&events.has(e.id)),'Conflicto de identificadores')
  validState(data,next)
  return {payload,next}
 }
 return {reconcile,subset,verifySnapshot,database,decode,empty,transition,rank,identity}
})()

// Pure, deterministic assessment rules. Attempt IDs are generated by the caller.
const Assessment=(()=>{
 const skills=['Escucha','Lectura','Gramática','Vocabulario','Escritura','Oral','Interacción','Medicina']
 const open=['writing','oral','interaction','case']
 const modes=['Práctica','Examen','Simulacro','Diagnóstico']
 const norm=s=>String(s).normalize('NFC').toLowerCase().replace(/[.,;:!?…]+$/u,'').trim().replace(/\s+/gu,' ')
 function grade(q,x){
  if(x==null||typeof x==='string'&&!x.trim()||Array.isArray(x)&&!x.length)return 'blank'
  if(open.includes(q.type))return 'self'
  if(q.type==='multiple')return Array.isArray(x)&&x.length===q.answer.length&&q.answer.every(n=>x.includes(n))?'ok':'miss'
  if(q.type==='match')return Array.isArray(x)&&x.length===q.answer.length&&q.answer.every((n,i)=>x[i]===n)?'ok':'miss'
  if(q.options.length)return x===q.answer?'ok':'miss'
  if([q.answer,...q.alternatives].some(v=>norm(v)===norm(x))&&(q.topic!=='Pregunta clínica'||/\?\s*$/.test(x)))return 'ok'
  return ['rewrite','correct','short'].includes(q.type)?'unknown':'miss'
 }
 const hash=(seed,id)=>{let h=seed|0;for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
 function start({id,seed,minutes,mode,skill=-1,now,ids=[],adaptive=false}){
  return {v:1,id,seed,minutes,mode,skill,start:now,end:0,deadline:now+minutes*60000,adaptive,
   limit:ids.length||Math.min(48,Math.max(3,Math.floor(minutes*1.2))),ids:[...ids],answers:{},marks:{},index:0}
 }
 function score(t,bank){
  return t.ids.map(id=>[id,grade(bank.get(id),t.answers[id])])
 }
 function select(t,bank,past=[],now=Date.now()){
  if(t.end||now>=t.deadline||t.ids.length>=t.limit)return null
  const used=new Set(t.ids),counts=Array(8).fill(0),seen=new Map()
  let level=1
  for(const row of past)for(const [id,outcome] of row.results)if(outcome==='ok')seen.set(id,(seen.get(id)||0)+1)
  for(const [id,outcome] of score(t,bank)){
   counts[bank.get(id).skill]++
   if(t.adaptive)level=Math.max(1,Math.min(3,level+(outcome==='ok'?1:outcome==='miss'?-1:0)))
  }
  const pool=[...bank.values()].filter(q=>!used.has(q.id)&&!open.includes(q.type)&&(t.skill<0||q.skill===t.skill))
  if(!pool.length)return null
  const targets=new Set(pool.map(q=>q.skill))
  if(t.adaptive&&t.ids.length>=15&&[...targets].every(k=>counts[k]>=2)&&score(t,bank).slice(-8).every(([,r])=>r==='ok'))return null
  const rank=q=>counts[q.skill]*100+(seen.has(q.id)?10:0)+(t.adaptive?Math.abs(level-q.level):0)
  let best,lowest=Infinity,tie=Infinity
  for(const q of pool){
   const r=rank(q)
   if(r>lowest)continue
   const h=hash(t.seed,q.id)
   if(r<lowest||h<tie||h===tie&&q.id<best){best=q.id;lowest=r;tie=h}
  }
  return best
 }
 function extend(t,bank,past,now){
  const id=select(t,bank,past,now)
  if(!id)return false
  t.ids.push(id);t.index=t.ids.length-1;return true
 }
 function finish(t,bank,now){
  if(!t.end)t.end=Math.min(t.deadline,Math.max(t.start,now))
  return {v:1,mode:t.mode,at:t.end,minutes:t.minutes,skill:t.skill,results:score(t,bank),complete:t.ids.length>=t.limit&&t.ids.every(id=>grade(bank.get(id),t.answers[id])!=='blank')}
 }
 function project(history,bank,now=Date.now(),days=0){
  const rows=skills.map(name=>({name,n:0,hits:0,other:0,last:0,sum:0,weight:0,topics:new Map(),errors:new Map(),items:new Set(),recent:[],older:[]}))
  for(const h of history){
   if(h.at>now||days&&now-h.at>days*86400000)continue
   for(const [id,r] of h.results){
    const q=bank.get(id);if(!q)continue
    const row=rows[q.skill]
    if(!['ok','miss'].includes(r)){row.other++;continue}
    const age=(now-h.at)/86400000,ok=Number(r==='ok'),w=(h.mode===0?.6:1)*Math.pow(.5,age/60)
    const topic=row.topics.get(q.topic)||{n:0,hits:0,last:0}
    topic.n++
    topic.hits+=ok
    topic.last=Math.max(topic.last,h.at)
    row.topics.set(q.topic,topic)
    row.last=Math.max(row.last,h.at);row.items.add(id);row.n++;row.hits+=ok;row.weight+=w;row.sum+=ok*w
    if(!ok)row.errors.set(q.topic,(row.errors.get(q.topic)||0)+1)
    ;(age<=7?row.recent:row.older).push(ok)
   }
  }
  const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
  for(const r of rows){
   r.score=r.n?Math.round(100*r.sum/r.weight):null
   r.confidence=r.items.size<3||r.weight<2?'insuficiente':r.items.size<10?'limitada':'amplia'
   r.trend=r.recent.length>=3&&r.older.length>=3?Math.round((mean(r.recent)-mean(r.older))*100):null
  }
  return rows
 }
 function review(previous,confidence,now,mode){
  const old=previous||{step:0,due:0,lapses:0,tries:0}
  const step=confidence===0?0:Math.min(7,old.step+(now>=old.due?confidence:0))
  const lapses=old.lapses+Number(!confidence),days=[0,1,3,7,14,30,60,120][step]
  const wait=days?Math.round(days*86400000/(1+lapses/(old.tries+1))):600000
  return {step,due:confidence&&old.due>now?old.due:now+wait,lapses,tries:old.tries+1,mode,last:now,confidence}
 }
 function writing(text,terms=[]){
  const words=text.normalize('NFC').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]
  return {count:words.length,missing:terms.filter(t=>!words.includes(t)),connectors:[...new Set(words.filter(w=>['mas','porque','portanto','porém','então','embora','assim'].includes(w)))],
   repeated:words.filter((w,i)=>w===words[i-1]),punctuation:/[.!?…]\s*$/.test(text),
   checks:[[/\ba gente vamos\b/i,'a gente vai'],[/\beu vai\b/i,'eu vou'],[/\bas pessoa\b/i,'as pessoas'],[/\bnós vai\b/i,'nós vamos'],[/\bvoce\b/i,'você']].filter(([re])=>re.test(text)).map(([,hint])=>hint)}
 }
 return {skills,open,modes,grade,start,extend,select,score,finish,project,review,writing,norm}
})()

// Stable slugs. Original fictional material, awaiting human language review.
const AcademicContent={
// key | theme | title | text | question | correct | distractor | evidence | glossary
readings:`feira|Cotidiano|O último sábado|Na feira do bairro, Dona Iara vende pão às quartas e aos sábados. No último sábado de cada mês, porém, ela visita a irmã. Nesse dia, o filho abre a barraca e só aceita dinheiro.|O que muda no último sábado?|O filho atende na barraca.|A feira fecha mais cedo.|Nesse dia retoma o último sábado do mês.|barraca=puesto
chave|Cotidiano|Um bilhete na porta|Lia, deixei sua chave com o porteiro da manhã. Ele sai ao meio-dia. Se você chegar mais tarde, passe na padaria da esquina e me ligue de lá. Vou estar no prédio ao lado. Rui.|Quem deve telefonar se chegar depois das doze?|Lia|O porteiro|O bilhete se dirige a Lia pelo nome.|porteiro=portero
rua|Cotidiano|A rua sem carros|Todo domingo a rua das Flores fica fechada para carros até as quatro da tarde. Os moradores aproveitam para jogar bola. Hoje, por causa da chuva, a partida foi cancelada, mas a rua continua fechada.|O que foi cancelado?|O jogo|O fechamento da rua|Mas introduz a informação que continua válida.|partida=partido
balsa|Viajes|A travessia|A balsa leva vinte minutos para atravessar o rio. Caio chegou ao cais às oito e viu a embarcação partir. A próxima saía às oito e meia. Ele comprou um jornal e esperou na sombra.|A que horas Caio poderia chegar à outra margem, sem atrasos?|Às oito e cinquenta|Às oito e vinte|Some a duração da travessia à segunda partida.|cais=muelle
janela|Viajes|Troca de lugar|Reservei uma poltrona na janela para ver o litoral. Durante o embarque, um pai perguntou se eu poderia trocar de lugar para que ele viajasse ao lado da filha. Aceitei e fui para o corredor.|Por que a pessoa trocou de lugar?|Para reunir pai e filha|Para enxergar melhor a paisagem|O pedido do pai levou à troca.|poltrona=asiento
mala|Viajes|Bagagem no terminal|A mochila azul encontrada ontem no ônibus está no guichê de informações. Para retirá-la, o dono deverá descrever o conteúdo. A equipe não divulgou fotografias do que havia dentro.|Por que os objetos não foram fotografados para o público?|Para ajudar a identificar o dono|Porque a mochila estava vazia|Descrever o conteúdo funciona como confirmação.|guichê=ventanilla
bolsa|Universidad|Bolsa de pesquisa|Podem se candidatar estudantes a partir do segundo semestre. O histórico escolar deve acompanhar a carta de interesse. A entrevista será remota, embora as reuniões do projeto ocorram no campus.|Qual etapa acontece a distância?|A entrevista|As reuniões do projeto|Embora marca o contraste entre as etapas.|histórico escolar=expediente académico
grupo|Universidad|Seminário de sexta|Nosso grupo dividiu o trabalho em três partes. Ana reuniu os dados, Luís organizou os gráficos e eu fiquei com a apresentação. Na véspera, Luís perdeu a voz. Mesmo assim, não precisamos redistribuir as tarefas.|Por que a apresentação pôde continuar?|Outra pessoa já ia falar.|Os gráficos foram retirados.|O narrador já era responsável pela apresentação.|véspera=víspera
livros|Universidad|Devolução sem fila|A biblioteca instalou uma caixa de devolução perto da entrada. Livros deixados depois das dezoito horas serão registrados no dia útil seguinte. Para renovar um empréstimo, use o portal do aluno.|O que se faz pelo portal?|A renovação|A entrega física dos livros|O aviso distingue renovar de devolver.|empréstimo=préstamo
turno|Trabajo|Uma troca possível|Posso cobrir seu turno na terça se você ficar com o meu na sexta. Só preciso confirmar com a coordenação até amanhã. Enquanto isso, mantenha seu nome na escala original.|A troca já foi autorizada?|Ainda não|Sim, desde ontem|Só preciso confirmar indica uma condição pendente.|escala=cuadrante de turnos
prazo|Trabajo|Duas versões|Por favor, envie a versão preliminar até quinta. Quero discutir os números na sexta antes de apresentar o relatório à diretoria na segunda. Não é necessário formatar as tabelas por enquanto.|Qual é a prioridade para quinta?|Compartilhar o rascunho|Finalizar o desenho das tabelas|Preliminar e por enquanto indicam uma etapa intermediária.|rascunho=borrador
oficina|Trabajo|A oficina itinerante|A empresa testou uma oficina móvel para atender bairros distantes. O número de chamados caiu na sede, mas a procura total aumentou. A direção decidiu ampliar o teste antes de comprar outro veículo.|O que a direção decidiu?|Prolongar a experiência|Comprar um veículo imediatamente|Antes de comprar delimita a decisão atual.|sede=sede central
roda|Cultura|Uma roda na praça|A roda de choro começou com três músicos. Hoje há tantos participantes que o grupo combina uma ordem para tocar. Quem chega sem instrumento pode ouvir, cantar ou ajudar a organizar as cadeiras.|É obrigatório levar instrumento?|Não, há outras formas de participar.|Sim, todos precisam tocar.|A última frase enumera alternativas.|roda=reunión en círculo
cordel|Cultura|Versos no varal|Na escola, os alunos penduraram pequenos folhetos num varal. Cada turma leu em voz alta os versos que escreveu sobre o bairro. Ao fim da tarde, os visitantes levaram cópias para casa.|Quem produziu os versos?|As turmas da escola|Os visitantes|O verbo escreveu se refere a cada turma.|varal=tendedero
junina|Cultura|Convite para o arraial|O salão já está enfeitado para a festa junina. A quadrilha começa às sete, mas quem quiser aprender os passos pode chegar meia hora antes. Ninguém precisa vir em dupla.|Quando começa o ensaio para iniciantes?|Às seis e meia|Às sete e meia|Meia hora antes das sete equivale a seis e meia.|dupla=pareja
ligar|Conversaciones|Sinal fraco|— Você me ouve agora? — Só de vez em quando. — Então vou sair do elevador e ligar de novo. — Melhor mandar uma mensagem. Minha aula já vai começar.|Qual solução a segunda pessoa prefere?|Uma mensagem escrita|Uma ligação mais longa|Melhor introduz uma preferência.|de vez em quando=de vez en cuando
cafe|Conversaciones|No caminho|— Vamos tomar um café depois da aula? — Hoje não dá. Tenho que buscar meu sobrinho. — E amanhã? — Amanhã posso, desde que seja perto da estação.|Que condição foi apresentada?|Encontrar-se perto da estação|Terminar antes da aula de hoje|Desde que introduz uma condição.|sobrinho=sobrino
chuva|Conversaciones|O guarda-chuva|— Você viu meu guarda-chuva? — Aquele vermelho? Emprestei ao Paulo. — O meu é verde. — Ah, então está atrás da porta. Desculpe a confusão.|Qual guarda-chuva está com Paulo?|O vermelho|O verde|A correção separa os dois objetos.|atrás=atrás
horta|Noticias ficticias|Horta no centro|O município fictício de Pedra Clara abriu uma horta em um terreno antes usado como estacionamento. Segundo a associação local, as primeiras colheitas serão destinadas à cozinha comunitária. A venda de excedentes ainda está em discussão.|O que ainda não foi decidido?|A venda de excedentes|A localização da horta|Ainda está em discussão indica ausência de decisão.|colheita=cosecha
ponte|Noticias ficticias|Passarela reaberta|Depois de dois meses de obras, a passarela da Vila Azul voltou a receber pedestres. O acesso pelo lado norte, entretanto, continuará interditado até a instalação de uma nova rampa.|Qual é a principal ressalva do anúncio?|Um dos acessos segue fechado.|A obra ainda não começou.|Entretanto limita o alcance da reabertura.|passarela=pasarela
jornal|Noticias ficticias|Rádio da escola|A rádio escolar de Porto Novo passou a oferecer transcrições dos programas. A proposta surgiu de uma turma que queria consultar as entrevistas durante as aulas. Os arquivos sonoros continuam disponíveis.|O que as transcrições fazem?|Complementam os áudios|Substituem os programas gravados|Continuam disponíveis exclui a substituição.|turma=grupo de clase
dados|Académico|Uma amostra pequena|Em um levantamento exploratório, quinze voluntários anotaram os horários em que costumavam ler. A maioria preferiu a noite. Como todos frequentavam o mesmo curso noturno, os autores evitaram generalizar a preferência para a população inteira.|Qual limitação os autores reconhecem?|A composição restrita da amostra|A ausência de leitores noturnos|Todos vieram do mesmo curso.|levantamento=estudio
fonte|Académico|Duas fontes|Os registros administrativos indicavam queda nas visitas à biblioteca. Já as entrevistas apontavam aumento na consulta de livros digitais. Para entender a aparente contradição, a equipe distinguiu entrada no prédio de acesso ao acervo.|Por que os resultados podem coexistir?|Medem formas diferentes de acesso.|As entrevistas contaram apenas visitas presenciais.|O acervo digital pode ser consultado fora do prédio.|acervo=colección
metodo|Académico|Memória de um bairro|O projeto comparou mapas antigos com relatos de moradores. Os mapas permitiram localizar ruas que mudaram de nome. Os relatos, por sua vez, revelaram como os moradores usavam esses espaços. Nenhuma das fontes, isoladamente, respondia às duas perguntas.|Que ideia organiza o texto?|As fontes se complementam.|Os relatos invalidam os mapas.|Cada fonte permite responder a uma pergunta distinta.|relato=testimonio
acolhida|Salud|Primeira visita|No posto fictício do bairro, uma voluntária explica onde ficam os setores. Quando uma pessoa pergunta sobre o resultado de um exame, ela indica o balcão responsável e esclarece que não tem acesso aos documentos.|Qual é a função da voluntária?|Orientar sobre os locais|Interpretar os resultados|Ela não tem acesso aos documentos.|balcão=mostrador
agenda|Salud|Mudança de sala|A roda de conversa sobre comunicação em saúde mudou da sala dois para a sala cinco. O encontro continua marcado para as três da tarde. Quem já se inscreveu não precisa preencher outro formulário.|O que mudou?|A sala|O horário|Continua marcado confirma o horário anterior.|encontro=encuentro
escuta|Salud|Perguntar antes|Durante uma atividade de comunicação, a personagem Rosa ficou em silêncio. Em vez de completar a resposta por ela, o estudante perguntou se preferia mais tempo ou uma pergunta diferente. Rosa pediu que ele repetisse a última frase.|O que Rosa pediu?|Uma repetição|O fim da entrevista|A última frase informa a escolha de Rosa.|em vez de=en lugar de
equipe|Hospital|Passagem de turno|Na simulação, a equipe da manhã informou que o familiar havia telefonado. A equipe da tarde perguntou se o horário da visita já tinha sido combinado. O registro mencionava apenas o pedido de contato, sem indicar horário.|O que não se pode confirmar?|A hora da visita|O pedido de contato|O registro contém apenas o pedido.|passagem de turno=relevo de turno
nome|Hospital|Como chamar alguém|Na ficha da personagem consta o nome completo, mas ela prefere ser chamada de Bia. O estudante confirma a preferência em voz baixa e pergunta se ela quer a presença do acompanhante durante a conversa.|O que o estudante ainda precisa saber?|Se o acompanhante deve ficar|Se a pessoa prefere o nome Bia|A segunda pergunta ainda não foi respondida.|acompanhante=acompañante
aviso|Hospital|Um aviso incompleto|O aviso na sala de espera dizia que a reunião com as famílias seria transferida para outro andar. Como não havia indicação de sala, a recepcionista procurou a organização antes de orientar os visitantes. Preferiu confirmar a informação a dar um número incerto.|Por que a recepcionista procurou a organização?|Faltava identificar a sala.|Precisava cancelar a reunião.|A mudança de andar não informava o destino exato.|andar=piso`.split('\n').map(x=>x.split('|')),
 writing:[
 ['amigo','Mensaje informal','Invita a una amiga a la feria. Propón hora y lugar.','sábado','Oi, Bia! Vamos à feira no sábado? Posso te encontrar às nove na entrada. O que acha?'],
 ['email','Correo','Escribe al profesor para confirmar la sala del seminario.','sala','Prezado professor, gostaria de confirmar em que sala será o seminário de sexta. Agradeço desde já. Atenciosamente, Bia.'],
 ['pedido','Solicitud','Solicita una prórroga a la coordinación y explica el motivo.','prazo','Prezada equipe, solicito a extensão do prazo porque ainda aguardo o histórico escolar. Seria possível entregar a documentação na sexta?'],
 ['lugar','Descripción','Describe un lugar de tu barrio a un visitante.','bairro','No meu bairro há uma praça arborizada perto do rio. Aos domingos, as famílias se reúnem ali para conversar.'],
 ['viagem','Narración','Cuenta a un colega un imprevisto durante un viaje.','quando','Quando cheguei ao cais, a balsa já tinha partido. Comprei um jornal e esperei a próxima viagem.'],
 ['opiniao','Opinión','Comenta en un foro si prefieres leer en papel o en pantalla. Justifica.','porque','Prefiro ler em papel porque consigo fazer anotações nas margens. Porém, uso a versão digital quando viajo.'],
 ['resumo','Resumen','Resume la lectura para el boletín escolar sin introducir hechos nuevos.','leitura','A leitura apresenta uma iniciativa local e explica a quem ela se destina.','horta'],
 ['academico','Texto académico','Explica a un grupo de investigación el límite de la muestra del estudio.','amostra','A amostra reúne apenas estudantes de um curso noturno. Por isso, a preferência observada não pode ser generalizada.','dados'],
 ['trabalho','Comunicación profesional','Informa a tu equipo sobre una entrega preliminar y el siguiente paso.','relatório','Equipe, enviarei o relatório preliminar na quinta. Na sexta, podemos revisar os dados antes da apresentação.'],
 ['clinica','Comunicación clínica ficticia','Escribe al equipo ficticio para distinguir lo documentado de lo pendiente.','horário','A família pediu contato por telefone. O horário da visita ainda não consta no registro. Precisamos confirmar essa informação.','equipe']
 ],
 grammar:[
 ['art','Artículos','___ viagem foi curta.','A','O','Viagem es femenino.'],
 ['plural','Número','Os ___ chegaram cedo.','alunos','aluno','El sustantivo concuerda con os.'],
 ['pron','Pronombres','Este livro é para ___.','mim','eu','Después de para sin infinitivo se usa mim.'],
 ['prep','Preposición','Gosto ___ ler.','de','em','Gostar rige de.'],
 ['contr','Contracciones','Ela mora ___ Brasil.','no','em o','Em + o se contrae en no.'],
 ['pres','Presente','Nós ___ cedo.','saímos','sai','La forma de nós termina en mos.'],
 ['perf','Perfecto','Ontem eu ___ ao cinema.','fui','irei','Ontem sitúa la acción en el pasado.'],
 ['imp','Imperfecto','Quando criança, ela ___ aqui todos os dias.','brincava','brincará','El imperfecto expresa un hábito pasado.'],
 ['fut','Futuro','Amanhã nós ___ a resposta.','saberemos','soubemos','Saberemos sitúa el hecho en el futuro.'],
 ['cond','Condicional','Se pudesse, eu ___ mais.','viajaria','viajarei','Se pudesse presenta una hipótesis.'],
 ['sub','Subjuntivo','Espero que você ___ bem.','esteja','está','Espero que selecciona subjuntivo.'],
 ['ord','Imperativo','Por favor, ___ aqui, senhora.','assine','assinas','Assine corresponde al trato de senhora.'],
 ['irr','Irregulares','Eu ___ a resposta.','sei','sabo','Saber tiene primera persona irregular.'],
 ['con','Conectores','Queria ir, ___ estava sem tempo.','mas','portanto','Mas introduce contraste.'],
 ['comp','Comparativo','Esta sala é ___ do que a outra.','maior','mais grande','Maior es el comparativo habitual de grande.'],
 ['sup','Superlativo','O texto é ___! (muito fácil)','facílimo','facilmente','Facílimo intensifica el adjetivo.'],
 ['ser','Ser y estar','Agora a porta ___ aberta.','está','sou','Se describe el estado de la puerta.'],
 ['por','Por y para','Passei ___ Recife a caminho de Natal.','por','para','Por marca tránsito por un lugar.'],
 ['fala','Uso cotidiano','“Pois não?” ao atender um cliente significa…','Em que posso ajudar?','Não quero atender.','Es una fórmula brasileña de atención.']
 ]
}

function buildAssessmentBank(){
 const bank=new Map(),sources=new Set()
 function add(id,type,skill,topic,level,prompt,answer,why,options=[],extra={}){
  if(bank.has(id)||!prompt||!why||!topic)throw Error('Pregunta incompleta: '+id)
  bank.set(id,{id,version:1,type,skill,topic,level,prompt,answer,why,options,alternatives:[],audio:-1,context:'',tags:[Assessment.skills[skill],type],seconds:skill===0?60:40,source:'FALA 1.9',review:skill===7?'pendiente profesional y lingüística':'pendiente lingüística',...extra})
 }
 function original(prefix,items,topic,level,med=false){
  items.forEach(([k,source,prompt,options,answer,why],i)=>{
   const audio=k===0?sounds.indexOf(classData(source).audio):-1,context=k===1?source:''
   const identity=JSON.stringify([prompt,options,audio,context])
   if(sources.has(identity))return
   sources.add(identity)
   add(prefix+'-'+i,'single',med?7:[0,1,2,3][k],topic,level,prompt,answer,why,options,{audio,context,source:prefix,subskill:k})
  })
 }
 original('diagnostic',diagnosticQuestions,'Diagnóstico',1)
 checkpointBank.forEach((rows,i)=>original('checkpoint-'+i,rows,'Control '+(i+1),Math.min(3,i+1)))
 advancedForms.forEach((f,i)=>original('integrated-'+i,f.items,f.title,Math.min(3,1+i%4),i>=4))
 const pair=(n,a,b)=>n%2?[b,a]:[a,b]
 AcademicContent.readings.forEach(([slug,topic,title,context,q,right,wrong,why,,level],i)=>{
  const pos=(i*7+Math.floor(i/3))%2
  add('read-'+slug,'single',1,topic,level||1+Math.floor(i/10),q,pos,why,pair(pos,right,wrong),{context,title,...(level?{source:'FALA 2.0'}:{})})
 })
 AcademicContent.grammar.forEach(([slug,topic,q,right,wrong,why,,level],i)=>{
  const pos=(i*5+Math.floor(i/4))%2
  add('gram-'+slug,'single',2,topic,i<6?1:i<14?2:3,q,pos,why,pair(pos,right,wrong))
 })
 immersionContent.grammar.forEach(([slug,topic,q,a,b,why])=>add('transform-'+slug,slug==='acordo'?'correct':'rewrite',2,topic,2,q,a,why,[],{alternatives:[b],source:'FALA 1.8'}))
 deck.forEach(([es,pt],i)=>{
  const audio=sounds.indexOf(pt)
  if(audio>=0)add('dict-'+i,'dictation',0,'Dictado',Math.min(3,1+Math.floor(i/60)),'Escribe lo que oyes.',pt,es,[],{audio,source:'MP3 '+audio})
 })
 add('many-places','multiple',3,'Lugares',1,'Selecciona los dos lugares.',[0,2],'Praça y escola son lugares.',['praça','amanhã','escola','chegar'])
 add('boolean-date','boolean',1,'Calendario',1,'A reunião será na sexta.',1,'Se cambió al lunes.',['Verdadeiro','Falso'],{context:'A reunião de sexta foi transferida para segunda.'})
 add('order-hour','order',2,'Orden',1,'Forma la pregunta empezando por Que.','Que horas são?','Horas exige el plural são.',[],{parts:['são?','Que','horas']})
 add('pair-time','match',3,'Tiempo',1,'Relaciona cada palabra con su equivalente.',[2,0,1],'Hoje es hoy, ontem es ayer y amanhã es mañana.',['ayer','mañana','hoy'],{parts:['hoje','ontem','amanhã']})
 add('gap-article','gap',2,'Contracciones',1,'Completa con em + as. Estou ___ salas.','nas','Em + as = nas.')
 add('short-name','short',1,'Identificación',1,'Como se chama a estudante?','Lia','Se presenta como Lia.',[],{context:'Meu nome é Lia. Estudo em Natal.',alternatives:['Ela se chama Lia','A estudante se chama Lia']})
 AcademicContent.writing.forEach(([slug,title,prompt,,model],i)=>add('write-'+slug,'writing',4,title,2,prompt,null,model,[],{seconds:600,...(i>=10?{source:'FALA 2.0'}:{})}))
 advancedForms.forEach((f,i)=>add('oral-'+i,i>=4?'case':'oral',i>=4?7:5,f.title,2,f.oral,null,f.criteria.slice(2).join(' · '),[],{seconds:120,source:'FALA 1.8'}))
 Lab.catalog().forEach((s,i)=>add('talk-'+s.id,'interaction',s.medical?7:6,s.name,2,s.turns[0].goal,null,s.turns[0].answers[0],[],{context:s.turns[0].prompt,scene:i,source:i>=34?'FALA 2.0':'FALA 1.8'}))
 return bank
}

// Text evidence only. No transcript is persisted.
const SpeechLab=(()=>{
 const recognitionLanguage=typeof Courses==='undefined'?'pt-BR':Courses.current.language.recognition
 const aliases={pra:'para',pro:'para o',pros:'para os',pras:'para as',dr:'doutor',dra:'doutora',sr:'senhor',sra:'senhora',vc:'você',tô:'estou',tá:'está'}
 const digits='zero um dois três quatro cinco seis sete oito nove dez onze doze treze quatorze quinze dezesseis dezessete dezoito dezenove vinte'.split(' ')
 const words=s=>String(s??'').normalize('NFC').toLowerCase().match(/[\p{L}\p{N}]+/gu)?.slice(0,160)??[]
 const tokens=s=>words(s).flatMap(w=>(Object.hasOwn(aliases,w)?aliases[w]:/^\d{1,2}$/.test(w)&&digits[+w]||w).split(' '))
 .join(' ').replace(/\b(de o|de a|de os|de as|em o|em a|em os|em as|por o|por a|catorze)\b/g,x=>({'de o':'do','de a':'da','de os':'dos','de as':'das','em o':'no','em a':'na','em os':'nos','em as':'nas','por o':'pelo','por a':'pela',catorze:'quatorze'})[x]).split(' ').filter(Boolean)
 const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
 function compare(expected,heard,language=recognitionLanguage){
  const tokenize=language==='pt-BR'?tokens:words
  const b=tokenize(heard)
  if(!b.length)return null
  return [expected].flat().map(text=>{
   const a=tokenize(text),m=Array.from({length:a.length+1},(_,i)=>[i])
   for(let j=1;j<=b.length;j++)m[0][j]=j
   for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)
    m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+Number(a[i-1]!==b[j-1]))
   let i=a.length,j=b.length,edits=[],cost=m[i][j]
   while(i||j){
    const x=a[i-1],y=b[j-1]
    if(i&&j&&m[i][j]===m[i-1][j-1]+Number(x!==y)){
     edits.push([x===y?'igual':fold(x)===fold(y)?'tilde':'cambio',x,y]);i--;j--
    }else if(i&&m[i][j]===m[i-1][j]+1){edits.push(['falta',x,'']);i--}
    else{edits.push(['extra','',y]);j--}
   }
   return {text,edits:edits.reverse(),cost,wer:cost/Math.max(1,a.length),coverage:edits.filter(e=>e[0]==='igual').length/Math.max(1,a.length)}
  }).sort((x,y)=>x.cost-y.cost||x.wer-y.wer)[0]
 }
 const api=()=>window.SpeechRecognition||window.webkitSpeechRecognition
 let current=null
 function localVoice(language){
  const tag=language.toLowerCase().replace('_','-')
  return window.speechSynthesis?.getVoices().find(v=>v.localService&&v.lang.toLowerCase().replace('_','-')===tag)
 }
 async function capabilities(language=recognitionLanguage){
  const n=window.navigator||{},secure=!!window.isSecureContext,R=api(),native=window.FALA_SPEECH
  let permission='unknown',local=false,service=false
  try{permission=(await n.permissions.query({name:'microphone'})).state}catch{}
  try{
   if(native)({local,service}=await native.capabilities({language}))
   else if(secure&&R){
    service=true
    if(R.available&&'processLocally' in R.prototype)local=await R.available({langs:[language],processLocally:true})==='available'
   }
  }catch{}
  return {permission,local,service,record:secure&&permission!=='denied'&&!!(n.mediaDevices?.getUserMedia&&window.MediaRecorder),
   audio:!!window.Audio,speed:!!window.HTMLMediaElement&&'playbackRate' in window.HTMLMediaElement.prototype,
   storage:!!window.indexedDB,analysis:!!window.AudioContext,
   synth:!!localVoice(language)}
 }
 function cancel(){const r=current;current=null;r?.abort()}
 async function start(local,onText,onEnd,language=recognitionLanguage){
  if(current)return
  if(!local&&!window.confirm('El servicio de reconocimiento puede enviar tu voz a un proveedor externo. Usa datos ficticios. ¿Aceptas para este intento?'))return
  const native=window.FALA_SPEECH
  let timer,listener,r
  const session=current={abort(){clearTimeout(timer);listener?.remove();if(native)native.cancel().catch(()=>{});else r?.abort()},stop(){if(native)native.stop().catch(()=>finish('error'));else r?.stop()}}
  function finish(error){
   if(session!==current)return
   cancel();onEnd(error)
  }
  function result({items,partial,error}){
   if(session!==current)return
   if(error||!items?.length)return finish(error||'silencio')
   onText(items,partial)
   if(!partial)finish()
  }
  timer=setTimeout(()=>finish('tiempo'),30000)
  try{
   if(native){
    listener=await native.addListener('partial',result)
    if(session!==current){listener.remove();return}
    result(await native.start({local,language}))
   }else{
    r=new (api())()
    Object.assign(r,{lang:language,interimResults:true,maxAlternatives:3,continuous:false})
    if(local){
     if(!('processLocally' in r))throw Error()
     r.processLocally=true
     if(r.processLocally!==true)throw Error()
    }
    r.onresult=e=>{
     const row=e.results[e.resultIndex]
     result({partial:!row.isFinal,items:Array.from(row,x=>({text:x.transcript,confidence:x.confidence}))})
    }
    r.onerror=e=>finish(e.error)
    r.onend=()=>finish('silencio')
    r.start()
   }
  }catch{finish('no disponible')}
 }
 return {localVoice,compare,fold,words,capabilities,start,cancel,stop:()=>current?.stop(),busy:()=>!!current}
})()

// Translate only known educational controls. Identity, medical warnings and consent stay explicit.
const Immerse=(()=>{
 const labels={
  'Competencias y prioridades':'Competências e prioridades','Comprensión auditiva':'Compreensão oral','Comprobar formulación':'Verificar formulação',
  'Descargar texto':'Baixar texto','Detener':'Parar','Editar':'Editar','Entrada personal':'Entrada pessoal','Entrevista guiada · prioridad médica':'Entrevista guiada · prioridade médica',
  'Escribir al equipo':'Escrever à equipe','Escritura · Dos fuentes':'Escrita · Duas fontes','Escuchar ambas':'Ouvir as duas','Evaluación médica':'Avaliação de português médico',
  'Favoritos':'Favoritos','Fin del repaso':'Fim da revisão','Generar':'Gerar','Gramática aplicada':'Gramática aplicada','Guardar':'Salvar','Guardar audio':'Salvar áudio',
  'Guardar expresión':'Salvar expressão','Guardar nota':'Salvar nota','Informe':'Relatório','Integral':'Integral','Lectura · Dos fuentes':'Leitura · Duas fontes',
  'Medir duración y señal':'Medir duração e sinal','Mensual · 30 días':'Mensal · 30 dias','Mixto':'Misto','Pedir aclaración':'Pedir esclarecimento','Por evaluación':'Por avaliação',
  'Primera y última toma':'Primeira e última gravação','Prueba adaptativa':'Teste adaptativo','Próximo':'Próximo','Registrar autoevaluación':'Registrar autoavaliação',
  'Registrar coincidencia':'Registrar correspondência','Reproducir toma':'Ouvir gravação','Responder':'Responder','Resumir al equipo':'Resumir para a equipe',
  'Revisar indicios':'Revisar indícios','Semanal':'Semanal','Tanda escrita · 180 min':'Bloco escrito · 180 min','Versión breve · 30 min':'Versão curta · 30 min',
  'Volver a las tareas':'Voltar às tarefas','▶ Escuchar original':'▶ Ouvir original',
  'Última actividad registrada':'Última atividade registrada','Sin actividad registrada':'Sem atividade registrada',
  'Eliminar':'Excluir','Respaldar toma':'Salvar cópia da gravação','Transcribir · local':'Transcrever · local',
  'Transcribir · servicio externo':'Transcrever · serviço externo',
  'Mis cursos':'Meus cursos','Instalado · activo':'Instalado · ativo','Sesiones completadas':'Sessões concluídas','Requisitos':'Requisitos','Sin cursos previos':'Sem cursos anteriores','Información del curso':'Informações do curso','Competencias':'Competências',
  'Presentación oral':'Apresentação oral','Presentar el caso':'Apresentar o caso','Entrevistar':'Entrevistar','Vista previa':'Prévia','Aplicar plan':'Aplicar plano','Reanudar hoy':'Retomar hoje','Reprogramar para mañana':'Reagendar para amanhã','Modalidad':'Modalidade','Cantidad':'Quantidade','Competencia para errores':'Competência dos erros','Todas':'Todas','Escuchar':'Ouvir','Frases':'Frases',
  'Fichas':'Cartões','Ver respuesta':'Ver resposta','Olvidé':'Esqueci','Con esfuerzo':'Com esforço','Con confianza':'Com confiança','Repaso rápido':'Revisão rápida','Sesión terminada':'Sessão concluída','No hay fichas pendientes':'Não há cartões pendentes','Errores pendientes':'Erros pendentes','Portafolio académico':'Portfólio acadêmico','El audio y las frases usan el repaso del curso. Las palabras calificadas se guardan en tu vocabulario privado.':'O áudio e as frases usam a revisão do curso. As palavras avaliadas ficam no seu vocabulário privado.',
  'Inicio':'Início','Curso':'Curso','Practicar':'Praticar','Progreso':'Progresso','Ajustes':'Ajustes','Mi ruta':'Meu percurso','Diccionario':'Dicionário','Hablar':'Falar',
  'Portugués médico':'Português médico','Repasar':'Revisar','Simulacros':'Simulados','Pronunciación':'Pronúncia','Conversaciones':'Conversas','Escucha y dictado':'Escuta e ditado',
  'Comprender diálogos':'Compreender diálogos','Construir frases':'Construir frases','Buscar y repasar':'Buscar e revisar','Evolución oral':'Evolução oral','Mis grabaciones':'Minhas gravações',
  'Escenas y rúbricas':'Cenas e critérios','Lectura':'Leitura','Escritura':'Escrita','Evaluaciones':'Avaliações','Mi vocabulario':'Meu vocabulário','Repaso':'Revisão','Resultados':'Resultados',
  'Informes y constancias':'Relatórios e declarações','Plan del día':'Plano do dia','Centro de evaluación':'Central de avaliações','Diagnóstico':'Diagnóstico','Controles':'Verificações',
  'Evaluación integral':'Avaliação completa','Gramática':'Gramática','Historias':'Histórias','Escenas':'Cenas','Laboratorio de voz':'Laboratório de voz','Repaso acumulativo':'Revisão cumulativa',
  'Lecturas':'Leituras','Solo texto':'Somente o texto','Guardar selección':'Salvar seleção','Otra lectura':'Outra leitura','Comprensión':'Compreensão','Escribir resumen':'Escrever resumo',
  'Examen':'Prova','Práctica':'Prática','Simulacro':'Simulado','Siguiente':'Próxima','Entregar':'Entregar','Comenzar':'Começar','Configurar examen':'Configurar prova',
  'Práctica con ayuda':'Prática com ajuda','Revisión':'Revisão','Escucha':'Escuta','Vocabulario':'Vocabulário','Medicina':'Medicina','Interacción':'Interação',
  'Próxima frase':'Próxima frase','Repetir':'Repetir','Sin ayuda':'Sem ajuda','Con ayuda':'Com ajuda','Comparar texto escrito':'Comparar texto escrito','Comprobar':'Conferir',
  'Revisar':'Revisar','Continuar':'Continuar','Otra escena':'Outra cena','Preparar presentación':'Preparar apresentação','Guardar revisión':'Salvar revisão',
  'Iniciar':'Iniciar','Volver':'Voltar','Añadir palabra':'Adicionar palavra','Repasar pendientes':'Revisar pendências','Registrar intento':'Registrar tentativa',
  'Competencias y actividad':'Competências e atividade','Ver recomendaciones':'Ver recomendações','Plan personal':'Plano pessoal','Producción oral':'Produção oral',
  'Empezar':'Começar','Resumen':'Resumo','Actividad':'Atividade','Analíticas':'Análises','Perfil':'Perfil','Nube':'Nuvem'
 }
 const level=()=>JSON.parse(falaStorage.getItem('falaSpeaking1')||'{}').level||1
 function label(s,section=false){
  const target=Object.hasOwn(labels,s)?labels[s]:s,n=level()
  if(n===1||target===s||n===2&&!section)return s
  return n===2?target+' · '+s:target
 }
 function selector(){
  const n=level()
  return '<label>Inmersión · Imersão<select onchange="Lab.setting(\'level\',+this.value);go(14)">'+['Español + português','Mixto · Misto','Português com apoio','Português'].map((s,i)=>'<option value="'+(i+1)+'" '+(i+1===n?'selected':'')+'>'+s+'</option>').join('')+'</select></label><small>Se adapta la navegación y parte de la práctica. Conservamos avisos críticos en español.</small>'
 }
 return {label,level,selector}
})()

// Editable catalog. Each line is one two-step exchange with two accepted responses per step.
const immersionContent={
 listening:[
  [0,'Qual transporte aparece na conversa?','Ônibus','Avião','Trem','Cláudio pergunta se Ana também está esperando o ônibus.'],
  [2,'O que a pessoa pede em vez do café?','Pão e suco','Leite e açúcar','Chá e bolo','A resposta começa com Quero um pão.'],
  [3,'Quem trabalha em Lima?','A irmã','O irmão','A filha','Escute a primeira frase, antes de mora no Brasil.'],
  [5,'Onde Clara mora?','São Paulo','Lima','Recife','Sou de indica origem. Moro em indica residência.'],
  [72,'Onde a pessoa sente dor?','No ombro esquerdo','Nos dois braços','No joelho','Combine ombro com do lado esquerdo.'],
  [76,'O que mudou desde ontem?','A frequência aumentou','A sensação desapareceu','A sensação ficou constante','Com mais frequência indica que acontece mais vezes.'],
  [78,'Quando começou a sensação?','Há três dias','Ontem','Hoje','Há indica tempo decorrido.']
 ],
 branches:{
  mesa:['Prefiro uma mesa para quatro.','Para quatro, só no salão. Tudo bem?','Confirma el salón','Sim, no salão, por favor.','Tudo bem, no salão.'],
  loja:['Tem essa camisa em azul?','Só temos em verde.','Agradece y declina','Não, obrigado.','Não, obrigada.'],
  ligacao:['Aqui é a Ana.','Ana, pode ligar mais tarde?','Acepta llamar más tarde','Claro, ligo mais tarde.','Sim, posso ligar mais tarde.'],
  'med-dor':['Quando começou a dor?','Hoje de manhã.','Confirma el momento','Hoje de manhã, certo?','Começou hoje de manhã?'],
  'med-uso':['Posso ver a lista?','Claro, mas está incompleta.','Confirma que falta información','A lista está incompleta, certo?','Faltam informações na lista?'],
  'med-exame':['Você tem alguma dúvida?','Sim, pode explicar de novo?','Ofrece repetir la explicación','Claro, vou explicar de novo.','Sim, vou repetir a explicação.']
 },
 scenes:[
 ['loja','Compras','Posso ajudar?','Pregunta el precio de la camisa','Quanto custa esta camisa?','Qual é o preço desta camisa?','Custa cinquenta reais.','Confirma los cincuenta reales','São cinquenta reais, certo?','Cinquenta reais, é isso?'],
 ['mesa','Restaurante','Mesa para quantas pessoas?','Pide mesa para dos','Para duas pessoas, por favor.','Uma mesa para dois, por favor.','Na varanda ou no salão?','Prefiere la terraza','Na varanda, por favor.','Prefiro a varanda.'],
 ['onibus','Transporte','Aonde você vai?','Indica la estación','Vou para a estação.','Quero ir à estação.','O ônibus sai às três.','Confirma la hora','Às três, certo?','Sai às três, é isso?'],
 ['voo','Aeropuerto','Já fez o check-in?','Di que sí y pregunta por la puerta','Sim. Qual é o portão?','Já fiz. Qual é o portão de embarque?','Portão doze, no fim do corredor.','Confirma la puerta','Portão doze, certo?','É o portão doze?'],
 ['hotel','Hotel','Em nome de quem está a reserva?','Da el nombre ficticio Ana Lima','Em nome de Ana Lima.','A reserva está em nome de Ana Lima.','O café começa às sete.','Pregunta cuándo termina','Até que horas?','A que horas termina o café?'],
 ['aula','Universidad','Qual é a sua dúvida?','Pregunta por el aula','Em que sala é a aula?','Qual é a sala da aula?','Na sala oito, no térreo.','Confirma la planta','No térreo, certo?','É no térreo?'],
 ['reuniao','Trabajo','Podemos conversar agora?','Propón hablar mañana','Podemos conversar amanhã?','Que tal amanhã?','Amanhã às dez está bom?','Confirma el acuerdo','Combinado, até amanhã.','Sim, até amanhã às dez.'],
 ['parque','Amistades','Quer sair no sábado?','Propón ir al parque','Vamos ao parque?','Que tal ir ao parque?','Ótimo. Perto da entrada?','Acepta el punto de encuentro','Sim, perto da entrada.','Combinado, na entrada.'],
 ['ligacao','Teléfono','Alô, quem fala?','Identifícate como Leo','Aqui é o Leo.','É o Leo.','A ligação está ruim.','Ofrece volver a llamar','Posso ligar de novo?','Posso ligar novamente?'],
 ['ajuda','Pedir ayuda','O que aconteceu?','Explica que perdiste el pasaporte','Perdi meu passaporte.','Eu perdi o meu passaporte.','Você fala português?','Pide que hablen despacio','Pode falar mais devagar?','Pode falar devagar, por favor?'],
 ['rua','Direcciones','Você está procurando algo?','Pregunta por el museo','Onde fica o museu?','Como chego ao museu?','Vire à esquerda na praça.','Confirma la dirección','À esquerda, certo?','Viro à esquerda na praça?'],
 ['estagio','Entrevista','Por que quer a vaga?','Expresa interés en aprender','Quero aprender com a equipe.','Gostaria de aprender com a equipe.','Quando pode começar?','Di que el lunes','Posso começar na segunda-feira.','Na segunda-feira.'],
 ['med-id','Presentación e identificación','Bom dia. Quem é você?','Preséntate como estudiante','Bom dia, sou estudante.','Olá, sou estudante.','Muito prazer.','Pregunta con cortesía por el nombre','Como posso chamar você?','Como prefere ser chamado?'],
 ['med-dor','Dolor','Estou com dor.','Pregunta dónde duele','Onde dói?','Onde você sente dor?','Aqui nas costas.','Confirma el lugar','Nas costas, certo?','A dor é nas costas?'],
 ['med-alergia','Alergias','Quer saber do meu histórico?','Pregunta por alergias','Você tem alguma alergia?','Tem alergia a alguma coisa?','Tenho alergia a látex.','Confirma lo expresado','Alergia a látex, certo?','Você disse látex?'],
 ['med-uso','Medicamentos','Trouxe uma lista.','Pregunta qué medicamentos usa','Quais medicamentos você usa?','Que remédios você toma?','Não lembro os nomes.','Pide permiso para mirar la lista','Posso ver a lista?','Pode me mostrar a lista, por favor?'],
 ['med-ar','Síntomas respiratorios','Estou tossindo.','Pregunta cuándo comenzó','Quando começou a tosse?','Desde quando está tossindo?','Desde ontem.','Confirma el momento','Desde ontem, certo?','Começou ontem?'],
 ['med-comida','Síntomas digestivos','Sinto enjoo.','Pregunta cuándo ocurre','Quando sente enjoo?','Quando isso acontece?','Depois do almoço.','Confirma la respuesta','Depois do almoço, certo?','É depois do almoço?'],
 ['med-urina','Síntomas urinarios','Sinto um incômodo.','Pregunta si ocurre al orinar','É ao urinar?','Sente incômodo ao urinar?','Sim, desde segunda.','Confirma el día','Desde segunda-feira, certo?','Começou na segunda?'],
 ['med-exame','Consentimiento','O que vai acontecer?','Pide permiso para explicar el examen','Posso explicar o exame?','Posso falar sobre o exame?','Pode, mas fale devagar.','Confirma cómo hablarás','Claro, vou falar devagar.','Sim, vou falar mais devagar.'],
 ['med-familia','Familiares','Minha irmã pode participar?','Confirma el deseo de la persona','Quer que ela participe?','Você quer que sua irmã participe?','Sim, ela está lá fora.','Pide permiso para llamarla','Posso chamar sua irmã?','Posso chamar sua irmã agora?'],
 ['med-equipe','Equipo y urgencias','Onde está a equipe?','Indica la sala dos','Na sala dois.','A equipe está na sala dois.','Quem pediu ajuda?','Atribuye el pedido a Ana','Foi a Ana.','A Ana pediu ajuda.']
 ],
 focus:[
 [82,'RR y R','Contrasta el sonido fuerte de rr en bairro con la r simple de caro. La realización fuerte cambia según la región.'],
 [116,'R entre vocales','En caro hay un contacto breve de la lengua. Compara caro y carro sin prolongar la vocal.'],
 [95,'Õ en diptongo','Escucha la sílaba final de anotações. Deja pasar aire por la nariz durante el diptongo.'],
 [49,'D ante i','Escucha dias. En muchas regiones la d ante i suena africada, en otras se conserva como d.'],
 [121,'T y vocal final','En gente escucha la última sílaba. En muchas variedades la e final se aproxima a i y la t se palataliza.'],
 [51,'Enlace entre palabras','Repite volto a pé como un grupo. Compara el ritmo con una lectura palabra por palabra.'],
 [3,'Vocales abiertas','Contrasta avó con avô. Escucha la vocal final tónica.'],
 [4,'Vocales cerradas','Compara el timbre de ô en avô con ó en avó.'],
 [7,'Diptongos nasales','Escucha pão como una sílaba. Evita añadir una n independiente.'],
 [9,'NH y LH','Compara nh en minha con ñ y escucha lh en trabalha.'],
 [10,'Terminación nasal','Sigue la transición nasal de irmão.'],
 [11,'CH','En chave escucha el sonido continuo inicial, diferente de la ch española.'],
 [12,'R','Compara la r inicial de repetir con la de pergunta. Hay variantes regionales.'],
 [13,'Ritmo','Repite el grupo falar mais devagar sin separar cada palabra.'],
 [14,'Entonación','Sigue la curva de la pregunta con dos opciones.'],
 [17,'S','Distingue la s inicial de Sou de la s entre vocales en Brasil (Meu irmão mora no Brasil).'],
 [23,'Acento','En número la primera sílaba lleva el acento.'],
 [8,'Reducción vocálica','Escucha la vocal final de quer água en contexto. La a final átona puede ser más central.'],
 [20,'Contraste con español','Escucha eme y ene al deletrear.'],
 [31,'Vocal nasal','Observa la nasalidad en manhã y la sílaba tónica final.']
 ],
 grammar:[
 ['neg','Negación','Eu estudo. → nega','Eu não estudo.','Não estudo.','Não precede al verbo.'],
 ['pessoa','Persona','Eu tenho tempo. → nós','Nós temos tempo.','Temos tempo.','Ter cambia a temos.'],
 ['passado','Pretérito perfeito','Hoje eu vou ao curso. → ontem','Ontem eu fui ao curso.','Ontem fui ao curso.','Fui expresa una ida terminada.'],
 ['habito','Imperfeito','Eu leio todos os dias. → antes','Antes eu lia todos os dias.','Antes lia todos os dias.','Lia expresa el hábito pasado.'],
 ['futuro','Futuro','Eu estudo. → amanhã','Amanhã vou estudar.','Amanhã estudarei.','Ir + infinitivo y futuro simple son posibles.'],
 ['pergunta','Pregunta clínica','Você tem alergia. → pregunta','Você tem alergia?','Tem alguma alergia?','La entonación y el signo final indican pregunta.'],
 ['acordo','Concordancia','Corrige: As sala estão livre.','As salas estão livres.','As salas estão livres!','Artículo, nombre y adjetivo en plural.'],
 ['lugar','Contracción','Estou em + a sala.','Estou na sala.','Eu estou na sala.','Em + a se contrae en na.'],
 ['estado','Ser y estar','Traduce: Estoy cansada.','Estou cansada.','Eu estou cansada.','Estar indica un estado pasajero.'],
 ['pedido','Imperativo','Pide a você que repita con cortesía','Repita, por favor.','Por favor, repita.','Repita es la forma para você.'],
 ['falso','Falsos amigos','Traduce: La carpeta está aquí.','A pasta está aqui.','A pasta está aqui!','Pasta puede significar carpeta.']
 ]
}

// Original material pending human review. Append after historical entries.
const additions200={
 readings:[
 ['guarda','Viajes','A ficha do armário','Ao entrar no museu, deixei a mochila no armário 18. A atendente me deu uma ficha azul e pediu que eu a devolvesse na saída. Quando fui embora, entreguei a ficha e recebi a mochila.','O que ficou com o visitante durante a visita?','A ficha azul.','A mochila.','O visitante devolveu a ficha apenas ao sair.','armário=casillero',1],
 ['cesta','Cotidiano','A cesta da semana','A cesta pequena serve duas pessoas. Minha irmã vai passar a semana aqui com os filhos, então pedi a grande. Na semana que vem volto ao pedido de sempre.','Por que o pedido mudou?','A casa vai receber mais gente.','A cesta pequena saiu de linha.','A visita é temporária e o pedido anterior vai voltar.','cesta=canasta',1],
 ['varal','Cultura','Poesia na praça','Na praça, um varal de poemas liga duas árvores. Cada leitor pode levar um texto, desde que pendure outro no lugar. Júlia chegou sem papel e copiou um verso no celular para ler em casa.','Por que Júlia deixou o poema no varal?','Ela não tinha outro texto em papel para trocar.','Os poemas não podiam ser retirados em nenhuma hipótese.','A retirada dependia da troca de textos.','varal=tendedero',2],
 ['quadroturno','Trabajo','O quadro de horários','O quadro da cozinha ainda mostra o turno antigo. A gerente avisou por escrito que, a partir de quinta, a equipe da tarde entra às duas, uma hora mais tarde. A escala da manhã continua a mesma.','A que horas a equipe da tarde entrava antes?','À uma da tarde.','Às três da tarde.','Duas horas é uma hora depois do início anterior.','escala=cuadro de turnos',2],
 ['ponto','Universidad','Uma presença a distância','A lista de presença do seminário circulou apenas na sala. Quem acompanhou a transmissão recebeu um formulário individual. O prazo do formulário acabou ontem, mas a gravação continuará disponível até sexta.','O que ainda é possível fazer hoje, antes de sexta?','Assistir à gravação.','Enviar o formulário dentro do prazo.','Os dois prazos têm finalidades diferentes.','prazo=plazo',2],
 ['amostra','Ciencia','Um bairro de cada vez','A equipe contou bicicletas em duas ruas centrais durante três manhãs sem chuva. A primeira versão do título falava dos hábitos de toda a cidade. Na revisão, os autores limitaram o título aos locais e horários observados.','Qual problema a revisão procurou evitar?','Generalizar além das observações.','Omitir o nome de cada ciclista.','A coleta abrangeu poucos locais e horários.','coleta=recopilación',3],
 ['eco','Narrativa','Uma voz conhecida','Quando a rádio encerrou a programação, a voz de meu pai continuou na cozinha. Por um instante procurei o aparelho ligado. Então vi minha filha, de costas, repetindo de memória a despedida que o avô usava no fim de cada programa.','De onde vinha a voz depois do encerramento?','Da menina imitando o avô.','De uma segunda transmissão.','A narradora identifica a imitação feita pela filha.','despedida=despedida',2],
 ['reuniao','Hospital','Quem vai participar?','Na história fictícia, Dora pede que a equipe inclua o irmão na conversa de amanhã. O irmão só pode participar por telefone. A recepcionista anotou o pedido, mas ainda aguarda a confirmação do horário pela equipe.','O que ainda não foi definido?','A hora da conversa.','O grau de parentesco.','A equipe ainda precisa confirmar o horário.','irmão=hermano',2],
 ['relato','Salud','Duas fontes','No exercício de comunicação, a personagem Lia diz que chegou ao prédio às oito. O registro da recepção indica que a ficha foi aberta às oito e vinte. O estudante anotou os dois horários e identificou a fonte de cada informação.','Por que os horários não são necessariamente contraditórios?','Eles se referem a etapas distintas.','Um dos relógios estava comprovadamente errado.','Chegar ao prédio e abrir a ficha são eventos diferentes.','ficha=registro',3],
 ['edicao','Comunicación profesional','Uma revisão em aberto','A editora aprovou o texto com uma ressalva. O gráfico poderia permanecer se a equipe identificasse a fonte dos dados. Como o arquivo original não foi localizado a tempo, a edição de hoje saiu sem a figura.','O que impediu a publicação do gráfico?','A falta de comprovação da fonte no prazo.','A rejeição de todo o texto pela editora.','A condição dizia respeito à origem dos dados do gráfico.','ressalva=salvedad',3]
 ],
 writing:[
 ['achados','Objeto perdido','Describe un paraguas olvidado en un autobús y pregunta cómo recuperarlo.','guarda-chuva','Esqueci um guarda-chuva amarelo no ônibus das nove. Como faço para buscá-lo?'],
 ['convite','Invitación cultural','Invita a un colega a una lectura pública e indica qué llevar para participar en el intercambio.','poema','Vamos à leitura na praça? Leve um poema em papel para trocar.'],
 ['substituicao','Cambio de turno','Pide a tu compañera que cubra el viernes y ofrécele devolver el favor.','sexta','Você pode cobrir meu turno na sexta? Posso assumir o seu no sábado.'],
 ['errata','Fe de erratas','Corrige una fecha publicada. La visita será el día 18 y el boletín decía 16.','visita','A visita será no dia 18, e não no dia 16, como informamos no boletim.'],
 ['limite','Comunicación científica','Explica a un editor por qué observar dos calles no permite describir toda la ciudad.','ruas','Observamos apenas duas ruas. Sugiro limitar o título à área estudada.'],
 ['memoria','Narración familiar','Cuenta qué sonido te recuerda un lugar y explica la conexión.','quando','Quando ouço o sino, lembro da escola onde passei a infância.'],
 ['mediacao','Mediación universitaria','Explica a un alumno remoto cómo registrar su asistencia y qué documento esperar.','formulário','Preencha o formulário enviado por e-mail. Depois, aguarde o comprovante de presença.'],
 ['acesso','Accesibilidad','Escribe a la biblioteca para preguntar si hay una entrada sin escaleras y cómo llegar.','entrada','Há uma entrada sem escadas? Poderiam indicar o caminho a partir da praça?'],
 ['ligacao','Comunicación con familiares','En la historia ficticia de Dora, comunica al equipo la modalidad solicitada y el dato pendiente.','telefone','Dora gostaria que o irmão participasse por telefone. Ainda falta confirmar o horário.'],
 ['fontes','Presentación clínica ficticia','Distingue en dos frases lo referido por Lia y lo que consta en la ficha ficticia.','segundo','Segundo Lia, ela chegou às oito. A ficha registra a abertura às oito e vinte.']
 ],
 scenes:[
 ['mapa','Orientación en el museo','Precisa guardar alguma coisa?','Pregunta dónde dejar la mochila','Onde posso deixar a mochila?','Onde fica o guarda-volumes?','No corredor à esquerda.','Pregunta si necesitas una ficha','Preciso de uma ficha?','É necessário pegar uma ficha?'],
 ['estagioinicio','Prácticas universitarias','Você pode começar na segunda?','Propón empezar el martes','Posso começar na terça?','Podemos começar na terça-feira?','Tudo bem, de manhã ou à tarde?','Expresa preferencia por la mañana','Prefiro de manhã.','De manhã seria melhor.'],
 ['med-telefone','Reunión familiar ficticia','Meu irmão mora longe.','Pregunta si desea incluirlo por teléfono','Quer incluir seu irmão por telefone?','Gostaria que ele participasse por telefone?','Sim, mas ele trabalha de manhã.','Propón hablar por la tarde','Podemos conversar à tarde?','Que tal falar à tarde?'],
 ['med-registro','Recepción ficticia','Cheguei às oito.','Confirma si era la hora de llegada al edificio','Chegou ao prédio às oito?','Foi às oito que chegou ao prédio?','Isso. A ficha foi aberta depois.','Pregunta cuándo abrieron la ficha','Quando abriram a ficha?','A que horas a ficha foi aberta?']
 ],
 focus:[
 [2,'Vocal inicial','En estudo escucha la vocal inicial antes de st. Repite sin añadir una segunda vocal entre s y t.'],
 [5,'Acento final','En café destaca la última sílaba. Mantén el acento al enlazar con por favor.'],
 [18,'Enlace de palabras','Escucha el enlace en qual é y el comienzo de sobrenome. Compara las dos sílabas tónicas sin acelerar el final.'],
 [22,'Enumeración','Agrupa quatro, zero, meia, dois con pausas breves. En una secuencia de números meia representa seis.']
 ]
}
for(const k of ['readings','writing'])AcademicContent[k].push(...additions200[k])
for(const k of ['scenes','focus'])immersionContent[k].push(...additions200[k])

// Append-only materials. Human review pending. No additional media.
AcademicContent.readings.push(...[
 ['paoaviso','Cotidiano','O pedido da padaria','Seu Ari guarda pão para quem faz o pedido até as nove. Às oito e meia, Lúcia pediu quatro pães para buscar ao meio-dia. Ao chegar, viu a prateleira vazia, mas saiu com o pacote.','Por que Lúcia conseguiu levar os pães?','Ela fez uma reserva a tempo.','A padaria acabou de abrir.','O limite das nove vale para fazer o pedido, não para retirar.','buscar=recoger',1],
 ['chuvarua','Cotidiano','Um recado no elevador','Hoje a garagem vai passar por uma limpeza. Quem precisar sair antes das dez deve deixar o carro na rua na noite anterior. Depois das dez, o portão volta a funcionar.','Onde deve ficar o carro de quem sai às sete?','Na rua.','Na garagem.','A saída pela garagem só será liberada depois das dez.','portão=portón',1],
 ['jardimvaso','Cotidiano','A varanda de Nara','Nara rega as plantas da vizinha nas férias. Os vasos azuis ficam na varanda e os brancos na sala. Hoje só encontrou os azuis. Mais tarde recebeu uma foto dos outros na casa da filha da vizinha.','Quais vasos ficaram no apartamento?','Os da varanda.','Os da sala.','A foto explica para onde foram os vasos brancos.','vaso=maceta',1],
 ['bancodeira','Viajes','Lugar na janela','No ônibus, a poltrona 12 fica no corredor. A passageira da 11 pediu para trocar de lugar porque ia descer logo. Aceitei e passei o resto da viagem olhando a paisagem pela janela.','Em qual poltrona o narrador terminou a viagem?','Na 11.','Na 12.','Ele aceitou a troca e deixou a poltrona do corredor.','poltrona=asiento',1],
 ['bilheteilha','Viajes','Ida e volta','Na bilheteria do cais, João comprou apenas a ida para a ilha. Ainda não sabia se voltaria de barco ou se a prima iria buscá-lo de carro pela ponte.','O que João deixou para decidir depois?','Como voltar.','Qual ilha visitar.','As alternativas são dois meios de transporte para a volta.','cais=muelle',1],
 ['rodalivro','Cultura','Roda de leitura','No encontro de sábado, a biblioteca empresta os livros e cada pessoa lê um trecho em voz alta. Quem preferir pode apenas ouvir. Na primeira visita, André não falou, mas ficou até o fim.','André seguiu as regras do encontro?','Sim, ouvir também era permitido.','Não, todos precisavam ler.','A expressão quem preferir torna a participação oral opcional.','trecho=fragmento',1],
 ['bandaensaio','Cultura','O ensaio aberto','O cartaz prometia um ensaio aberto do bloco de carnaval. Quando a chuva começou, os músicos entraram no galpão e deixaram a porta aberta. Da calçada dava para ouvir cada parada e cada recomeço.','Por que a música parava várias vezes?','O grupo estava ensaiando.','A apresentação já tinha acabado.','O cartaz identifica a atividade como ensaio.','galpão=galpón',2],
 ['cordelverso','Cultura','A banca de cordel','O vendedor leu em voz alta a primeira estrofe de um folheto de cordel e fechou o livrinho justo quando a personagem abriu a carta. Três pessoas que passavam pela banca quiseram comprar o mesmo título.','Que efeito a interrupção parece ter produzido?','Curiosidade pelo conteúdo da carta.','Certeza sobre o final da história.','O vendedor suspendeu a leitura antes de revelar a mensagem.','banca=puesto',2],
 ['chavegrupo','Universidad','A chave da sala','O grupo reservou a sala de vídeo para as quatro. Só a representante podia retirar a chave, e ela estava presa no trânsito. Às quatro e dez, os colegas decidiram iniciar a discussão no pátio.','O que impediu a entrada imediata na sala?','A ausência de quem podia buscar a chave.','O cancelamento da reserva.','A sala estava reservada, mas o grupo dependia da representante.','pátio=patio',2],
 ['bolsacotas','Universidad','Documentos em duas etapas','Para concorrer à bolsa, envie o histórico e uma carta de intenção. Apenas os candidatos chamados para a entrevista deverão apresentar os originais. Bruno ainda aguarda a lista de convocados.','Em que momento Bruno deverá apresentar os originais?','Se for chamado para a entrevista.','Antes de enviar a carta.','A palavra apenas restringe a segunda exigência.','histórico=expediente académico',2],
 ['laboratorioturno','Universidad','Um horário em comum','O laboratório oferece uma oficina às quartas de manhã e outra às sextas à tarde. Rita trabalha todas as manhãs. Caio tem aula às sextas à tarde. Os dois querem aprender a mesma técnica e aceitam ir em dias diferentes.','Qual combinação permite que os dois participem?','Rita na sexta e Caio na quarta.','Os dois na quarta.','A oficina de quarta coincide com o trabalho de Rita.','oficina=taller',2],
 ['entregaloja','Trabajo','O pacote sem etiqueta','A transportadora recolheu cinco caixas, embora a nota registrasse seis. A sexta ficou no balcão por falta de etiqueta. A loja avisou ao cliente que enviaria o volume restante sem cobrar outro frete.','Quem vai arcar com o custo do segundo envio em relação ao cliente?','A loja, sem repassar outro frete ao cliente.','O cliente, com uma nova cobrança.','A loja se comprometeu a não cobrar o frete adicional.','frete=porte de envío',2],
 ['atarevisao','Trabajo','O verbo da ata','Na primeira versão da ata, lia-se que a equipe aprovou o orçamento. Uma participante pediu que o verbo fosse trocado por discutiu. A votação só ocorreria na reunião seguinte.','Que diferença a correção preserva?','Debater uma proposta não equivale a aceitá-la.','A votação foi antecipada.','Discutir descreve a conversa sem pressupor uma decisão.','ata=acta',3],
 ['sensorilha','Ciencia','Uma semana sem dados','O sensor da ilha deixou de transmitir na segunda e voltou a funcionar no sábado. No gráfico publicado, uma linha reta unia as duas últimas medições disponíveis. A equipe decidiu substituir esse trecho por um espaço em branco.','O que a mudança deixa mais claro?','A ausência de medições durante o intervalo.','A estabilidade comprovada do fenômeno.','A linha contínua poderia sugerir que houve observação direta.','trecho=tramo',3],
 ['abelhajardim','Ciencia','Flores e visitantes','Voluntários registraram mais visitas de abelhas no jardim novo do que no antigo. No entanto, passaram quatro horas no primeiro e apenas uma no segundo. Antes de divulgar a comparação, a coordenadora pediu o número de visitas por hora.','Que fator a coordenadora quer levar em conta?','A diferença no tempo de observação.','A distância entre os jardins.','A taxa por hora permite considerar o esforço desigual de observação.','taxa=tasa',3],
 ['entrevistafonte','Hospital','A frase entre aspas','No diálogo fictício, Raul diz que se sente sem energia. Ao apresentar o caso, a estudante repete a expressão entre aspas e acrescenta que ainda não perguntou em que situações isso acontece.','Que cuidado linguístico a estudante demonstra?','Distingue as palavras de Raul do que falta esclarecer.','Afirma que já conhece todas as circunstâncias.','As aspas marcam a fala original e ainda não indica a lacuna.','aspas=comillas',3],
 ['salareserva','Hospital','Sala reservada','Na simulação, uma familiar pede para conversar longe da fila. O atendente diz que a sala reservada está ocupada e pergunta se ela prefere esperar ali perto ou receber um aviso quando a sala ficar livre.','O que as duas alternativas têm em comum?','A conversa ocorrerá depois que a sala estiver livre.','A conversa será feita diante da fila.','As alternativas tratam de como aguardar, preservando o pedido de privacidade.','fila=cola',2],
 ['traduza','Salud','O sentido de retorno','Na cena fictícia, a recepcionista pergunta se Eva veio para o retorno. Eva responde que veio devolver um documento. Ao perceber a confusão, a recepcionista reformula a pergunta e menciona a consulta anterior.','Qual era o sentido de retorno na pergunta inicial?','Uma nova consulta relacionada à anterior.','A devolução de um documento.','A reformulação explicita a referência à consulta.','devolver=devolver',2],
 ['farolcasa','Narrativa','A luz da cozinha','Durante anos, ao voltar do turno da noite, eu via a luz da cozinha acesa. Minha mãe dizia que esquecia de apagá-la. No primeiro dia em que trabalhei de manhã, encontrei um bilhete junto ao interruptor. Dizia apenas: hoje você chega com o sol.','O que o bilhete sugere sobre a luz acesa?','Era um gesto intencional de acolhimento.','O interruptor nunca funcionou.','O comentário sobre a chegada com o sol dá outro sentido ao suposto esquecimento.','interruptor=interruptor',3],
 ['fotoverso','Narrativa','No verso da foto','Meu avô jurava que nunca tinha saído da cidade. Ao organizar suas fotografias, encontrei uma dele diante do mar. No verso, em letra miúda, alguém anotara o nome de um estúdio do bairro. Só então reparei na dobra do horizonte de tecido.','Como a narradora concilia a foto com o relato do avô?','O mar fazia parte de um cenário de estúdio.','O avô tinha viajado sem tirar fotografias.','A anotação e a dobra do tecido revelam o fundo pintado.','dobra=pliegue',3]
])
AcademicContent.writing.push(...[
 ['pacoteaviso','Aviso al cliente','Informa al cliente del envío en dos partes y aclara si debe pagar otro porte.','frete','Enviamos cinco caixas hoje. A última seguirá amanhã sem cobrança de outro frete.'],
 ['ataajuste','Rectificación','Pide a la secretaria que corrija el acta para que conste el debate sin atribuir una aprobación.','ata','Poderia substituir aprovou por discutiu na ata? A votação ainda não ocorreu.'],
 ['pesquisavisitas','Nota metodológica','Explica a los voluntarios del jardín cómo comunicar visitas de abejas con tiempos de observación distintos.','hora','Como os períodos foram diferentes, vamos informar as visitas por hora em cada jardim.'],
 ['cartacordel','Recomendación cultural','Recomienda a una amiga un encuentro de cordel y explica qué te interesó sin revelar el desenlace.','folheto','Vá à feira no domingo! O autor lê um folheto que começa com uma carta misteriosa.'],
 ['sensorlegenda','Pie de gráfico','Advierte al público de un boletín que el espacio en blanco del gráfico indica mediciones ausentes.','dados','O espaço em branco indica que não recebemos dados do sensor nesse intervalo.'],
 ['bolsaemail','Consulta universitaria','Pregunta a la coordinación de becas cuándo presentar originales y cómo confirmar que recibió tu carta.','originais','Em que etapa devo apresentar os originais? Poderiam confirmar o recebimento da minha carta?'],
 ['conviteroda','Invitación inclusiva','Invita a un vecino tímido a la rueda de lectura y aclara que puede participar escuchando.','ouvir','Vamos à biblioteca no sábado? Se preferir, você pode só ouvir a leitura.'],
 ['entrevistaraul','Síntesis de entrevista ficticia','Resume para una colega las palabras del personaje Raul y señala la información que falta.','energia','Raul diz que está sem energia. Ainda falta saber em que situações isso acontece.'],
 ['privacidadesala','Mensaje de recepción ficticia','Responde a la familiar de una escena ficticia que solicita privacidad y ofrece avisarle al liberarse la sala.','sala','Entendo que prefira conversar em particular. Posso avisar quando a sala estiver livre?'],
 ['fotomemoria','Microcuento','Narra para una revista escolar un descubrimiento que cambie tu interpretación de un objeto familiar.','foto','Achei que fosse uma carta de despedida. Atrás da foto encontrei o convite para a festa de boas-vindas.']
])
immersionContent.scenes.push(
 ['p3-cais','En el muelle','Vai querer ida e volta?','Compra solo la ida','Só a ida, por favor.','Quero apenas a ida.','Quer embarcar agora?','Pide el próximo barco','Prefiro o próximo barco.','Vou no próximo, por favor.'],
 ['p3-biblioteca','Club de lectura','Quer ler o primeiro trecho?','Pide escuchar primero','Posso ouvir primeiro?','Prefiro ouvir primeiro.','Quer uma cópia para acompanhar?','Acepta la copia','Sim, por favor.','Quero uma cópia, sim.'],
 ['p3-feira','Feria de artesanía','Qual peça chamou sua atenção?','Señala el cuenco azul','A tigela azul.','Gostei da tigela azul.','É para presente?','Pide envolverlo','Pode embrulhar?','Pode embrulhar para presente?'],
 ['p3-sensor','Datos ausentes','Por que o gráfico tem uma lacuna?','Explica la falta de datos','Faltam dados nesse período.','Não recebemos dados nesse período.','Vamos ligar os pontos?','Propón mantener el espacio','Prefiro manter o espaço.','Vamos deixar o espaço em branco.'],
 ['p3-carta','Becas','Já enviou a carta?','Confirma que la enviaste ayer','Enviei ontem.','Mandei a carta ontem.','Falta o histórico.','Ofrece adjuntarlo ahora','Posso anexar agora.','Vou anexar o histórico agora.'],
 ['p3-ruido','Presentación remota','Consegue ouvir minha voz?','Explica que hay eco','Estou ouvindo um eco.','Tem um eco.','E agora?','Confirma que mejoró','Agora está melhor.','Melhorou, sim.'],
 ['p3-caixa','Envío incompleto','Faltou uma caixa.','Informa del envío para mañana','A caixa vai amanhã.','Enviaremos a caixa amanhã.','Vou pagar outro frete?','Aclara que no hay cargo extra','Não haverá cobrança extra.','Não precisa pagar outro frete.'],
 ['p3-estudio','Archivo familiar','Onde foi tirada esta foto?','Menciona el estudio del barrio','No estúdio do bairro.','Foi no estúdio do bairro.','Como você sabe?','Indica la anotación del reverso','Está escrito no verso.','Há uma anotação no verso.'],
 ['med-p3-espera','Privacidad en recepción','Posso falar em particular?','Ofrece avisar al liberarse la sala','Posso avisar quando a sala ficar livre?','Quer que eu avise quando a sala ficar livre?','Sim. Onde posso esperar?','Indica los asientos junto a la ventana','Nas cadeiras perto da janela.','Pode esperar junto à janela.'],
 ['med-p3-retorno','Aclaración en admisión','É para devolver o papel?','Reformula la pregunta sobre la consulta anterior','Veio para outra consulta?','É uma consulta de retorno?','Sim, trouxe a ficha.','Pide permiso para ver la ficha','Posso ver a ficha?','Pode me mostrar a ficha?'],
 ['med-p3-fonte','Atribución del relato','Quem contou isso?','Atribuye la información al personaje Raul','Foi o Raul.','O Raul me contou.','Ele disse quando começou?','Señala que falta preguntar','Ainda preciso perguntar.','Ainda não perguntei.'],
 ['med-p3-ritmo','Ritmo de la entrevista','Você pode falar devagar?','Ofrece repetir la pregunta despacio','Posso repetir devagar.','Vou repetir mais devagar.','Pode escrever também?','Acepta escribir la pregunta','Claro, vou escrever.','Sim, posso escrever a pergunta.']
)
Object.assign(immersionContent.branches,{
 'p3-cais':['Quero ida e volta.','A volta fica em aberto?','Confirma que no fijarás horario','Sim, em aberto.','Sim, sem horário marcado.'],
 'p3-biblioteca':['Posso ler o último trecho?','Tudo bem. Já tem o texto?','Pide una copia para leer','Preciso de uma cópia.','Pode me dar uma cópia?'],
 'med-p3-espera':['Prefere voltar mais tarde?','Posso voltar às três?','Ofrece confirmar el horario','Vou confirmar o horário.','Posso verificar o horário.']
})
immersionContent.focus.push(
 [19,'Grupo tr','En soletrar aproxima la punta de la lengua para una vibración breve tras la t. Practica tr sin intercalar una vocal.'],
 [24,'Nasalidad en anos','Escucha la primera vocal de anos antes de n. Evita sustituir la n por la ñ del español años.'],
 [28,'Contraste informativo','En Não é Ana, é Bia, separa ambas partes y destaca el nombre corregido.'],
 [33,'Acento de matrícula','Marca la sílaba trí de matrícula y conserva el ritmo al añadir está confirmada.']
)
immersionContent.scenes.push(
 ['p3-aluguel','Alquiler','Gostou do apartamento?','Pregunta si el precio incluye los gastos comunes','O condomínio está incluído?','O valor inclui o condomínio?','Não, o condomínio é à parte.','Pide el importe total','Quanto fica no total?','Qual é o valor total?'],
 ['p3-feiraquilo','Compra de fruta','Vai levar a caixa inteira?','Pide medio kilo','Quero meio quilo.','Só meio quilo, por favor.','Prefere as frutas maduras?','Pide algunas verdes','Pode colocar algumas verdes?','Queria algumas verdes também.'],
 ['p3-rodoviaria','Cambio de andén','A plataforma mudou.','Pregunta dónde sale ahora el autobús','De qual plataforma sai agora?','Onde pego o ônibus agora?','Na doze, depois da escada.','Confirma el número','É a doze, certo?','Plataforma doze, não é?'],
 ['p3-fila','Turno de atención','Já pegou a senha?','Pregunta dónde sacar el turno','Onde pego a senha?','Onde retiro a senha?','Na máquina ao lado.','Pide ayuda con la máquina','Pode me ajudar com a máquina?','Pode mostrar como funciona?'],
 ['p3-costura','Arreglo de ropa','O que precisa ajustar?','Pide acortar los pantalones','Queria encurtar a calça.','Pode fazer a barra da calça?','Pode buscar na quinta.','Consulta si abre el sábado','Abre no sábado?','Vocês abrem aos sábados?'],
 ['p3-bicicleta','Bicicleta compartida','Conseguiu devolver a bicicleta?','Explica que no hay plazas disponibles','Não tem vaga livre.','Todas as vagas estão ocupadas.','Há outra estação na praça.','Pregunta si está lejos','Fica longe daqui?','É muito longe?'],
 ['p3-cafe','Cuenta compartida','A conta vai ser junta?','Solicita pagar por separado','Vamos pagar separado.','Pode dividir a conta?','Em partes iguais?','Indica que cada uno paga lo suyo','Cada um paga o que consumiu.','Cada um paga a sua parte.'],
 ['p3-teatro','Entradas para teatro','A sessão de hoje está lotada.','Consulta la función de mañana','Tem lugar para amanhã?','Há ingressos para amanhã?','Só na última fileira.','Reserva dos asientos contiguos','Quero dois lugares juntos.','Pode reservar duas poltronas lado a lado?'],
 ['p3-mudanca','Mudanza','Quando chega o caminhão?','Indica una franja de dos a cuatro','Entre duas e quatro da tarde.','Das duas às quatro da tarde.','Precisa reservar o elevador?','Ofrece hablar con la portería','Vou falar com a portaria.','Posso consultar a portaria.'],
 ['p3-encontro','Punto de encuentro','Estou na entrada principal. E você?','Indica que estás en la salida lateral','Estou na saída lateral.','Estou na porta lateral.','Quer que eu vá até aí?','Propón ir tú al encuentro','Eu vou até você.','Pode ficar aí que eu vou.'],
 ['p3-podcast','Podcast estudiantil','Posso gravar nossa conversa?','Autoriza solo el audio','Só o áudio, por favor.','Pode gravar apenas o áudio.','Posso publicar hoje?','Pide escucharlo antes','Quero ouvir antes.','Posso ouvir antes da publicação?'],
 ['p3-banca','Defensa de trabajo','Quanto tempo você tem para apresentar?','Indica que dispones de quince minutos','Tenho quinze minutos.','São quinze minutos.','Quer ensaiar comigo?','Acepta y pide que mida el tiempo','Sim, pode marcar o tempo?','Aceito, pode cronometrar?'],
 ['p3-referencia','Referencia bibliográfica','Encontrei o artigo que você pediu.','Pide el enlace permanente','Pode enviar o link permanente?','Pode me passar o endereço permanente?','Só tenho a versão impressa.','Solicita el título de la revista','Qual é o nome da revista?','Pode me dizer o título da revista?'],
 ['p3-dupla','Trabajo en pareja','Como vamos dividir o trabalho?','Ofrece redactar la introducción','Posso escrever a introdução.','Eu faço a introdução.','Eu preparo os slides.','Propón revisar juntos','Vamos revisar juntos?','Podemos fazer a revisão em dupla?'],
 ['p3-extensao','Proyecto comunitario','Quem vai participar da oficina?','Indica que es para vecinos del barrio','Os moradores do bairro.','A oficina é para a comunidade do bairro.','É preciso se inscrever?','Aclara que la entrada es libre','Não, a entrada é livre.','Não precisa de inscrição.'],
 ['p3-aula','Clase remota','Está vendo a apresentação?','Explica que la pantalla está congelada','A tela travou.','A imagem está congelada.','Vou compartilhar de novo.','Confirma que ya ves las diapositivas','Agora vejo os slides.','Já consigo ver a apresentação.'],
 ['p3-troca','Intercambio lingüístico','Qual idioma vamos praticar primeiro?','Propón empezar por portugués','Vamos começar pelo português?','Podemos começar em português?','Quer que eu corrija na hora?','Pide correcciones al final','Prefiro as correções no fim.','Pode corrigir no final?'],
 ['p3-plantao','Tutoría académica','Qual parte do exercício ficou confusa?','Identifica el segundo paso','Não entendi a segunda etapa.','Tenho dúvida no segundo passo.','Quer outro exemplo?','Pide un ejemplo con números','Pode dar um exemplo com números?','Queria um exemplo numérico.'],
 ['p3-reuniao','Minuta de reunión','A equipe aprovou a proposta?','Aclara que solo hubo debate','Só discutimos a proposta.','A proposta foi apenas debatida.','Quando será a votação?','Indica la próxima reunión','Na próxima reunião.','Vamos votar no próximo encontro.'],
 ['p3-entrega','Negociación de plazos','Consegue entregar tudo hoje?','Ofrece una versión preliminar','Posso entregar uma versão preliminar.','Consigo enviar um rascunho.','E a versão final?','Comprométete a enviarla el jueves','Envio a versão final na quinta.','Na quinta-feira mando a versão final.'],
 ['p3-arquivo','Control de versiones','Qual arquivo devo abrir?','Indica la versión con fecha de ayer','Abra a versão de ontem.','Use o arquivo com a data de ontem.','Posso apagar o anterior?','Pide conservar una copia','Guarde uma cópia, por favor.','Prefiro manter uma cópia.'],
 ['p3-legenda','Accesibilidad audiovisual','O vídeo está pronto para publicação?','Explica que faltan subtítulos','Ainda faltam as legendas.','O vídeo ainda está sem legendas.','Quem pode revisar o texto?','Ofrece revisarlo personalmente','Eu posso revisar.','Eu faço a revisão.'],
 ['p3-orcamento','Presupuesto','O preço inclui a montagem?','Aclara que se cobra aparte','A montagem é cobrada à parte.','A montagem não está incluída.','Você pode detalhar os valores?','Ofrece enviar un desglose por correo','Envio os valores por e-mail.','Posso mandar o orçamento detalhado por e-mail.'],
 ['p3-fonte','Verificación de fuente','De onde veio esse número?','Indica que procede del informe anual','Do relatório anual.','O dado veio do relatório anual.','Você lembra a página?','Ofrece comprobar la página','Vou conferir a página.','Posso verificar o número da página.'],
 ['med-p3-cardio','Cardiología ficticia','Senti o coração disparar.','Pregunta qué hacía en ese momento','O que fazia naquele momento?','O que estava fazendo nessa hora?','Estava lendo.','Confirma que estaba leyendo','Estava lendo, certo?','Então estava lendo?'],
 ['med-p3-pneumo','Neumología ficticia','A tosse mudou de horário.','Pregunta cuándo ocurre ahora','Quando costuma tossir agora?','Em que horário a tosse aparece agora?','De madrugada.','Confirma la madrugada','De madrugada, certo?','Então é de madrugada?'],
 ['med-p3-neuro','Neurología ficticia','Às vezes esqueço uma palavra.','Solicita un ejemplo de palabra','Pode dar um exemplo de palavra?','Pode citar uma dessas palavras?','Ontem esqueci a palavra janela.','Confirma la palabra ventana','A palavra era janela?','Foi a palavra janela?'],
 ['med-p3-derma','Dermatología ficticia','Percebi uma mancha.','Pregunta dónde la notó','Onde percebeu a mancha?','Em que parte do corpo notou a mancha?','No braço.','Aclara en cuál brazo','Em qual braço?','No braço direito ou no esquerdo?'],
 ['med-p3-gastro','Gastroenterología ficticia','Anotei os horários das refeições.','Solicita permiso para leer las notas','Posso ler suas anotações?','Posso ver o que anotou?','Claro, estão no celular.','Pide que muestre la primera','Pode mostrar a primeira anotação?','Pode me mostrar a primeira?'],
 ['med-p3-nefro','Nefrología ficticia','Trouxe dois relatórios.','Pregunta cuál es el más reciente','Qual é o mais recente?','Qual dos dois é mais novo?','O da pasta azul.','Confirma el color de la carpeta','A pasta é azul, certo?','O da pasta azul, não é?']
)

// Append-only educational evidence, plus small keyed settings and resumable turns.
// Raw utterances, recognition responses and recordings never enter this record.
const Lab=(()=>{
 const key='falaSpeaking1',S=SpeechLab,C=immersionContent
 const kinds=['diálogo','dictado','orden','hueco','selección','gramática','oral','sombra','cotidiano','clínico','texto','voz','grabación']
 const rates=[.75,.9,1,1.1,1.25]
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const el=id=>document.getElementById(id)
 let cached,raw
 function read(){
  const serial=falaStorage.getItem(key)||'{}'
  if(raw!==serial){cached=JSON.parse(serial);raw=serial}
  return cached
 }
 function valid(data){
  if(!data||typeof data!=='object'||Array.isArray(data))return false
  return Object.entries(data).every(([k,v])=>{
   if(k==='speed')return rates.includes(v)
   if(k==='level')return [1,2,3,4].includes(v)
   if(/^turn-[a-z0-9-]+$/.test(k))return Number.isInteger(v)&&v>=0&&v<=3
   if(/^fav-\d{1,3}$/.test(k))return typeof v==='boolean'
   if(/^word-[a-f0-9]{32}$/.test(k))return Array.isArray(v)&&v.length===4&&v.every(x=>typeof x==='string'&&x.length<=160)
   return /^e-[a-f0-9]{32}$/.test(k)&&v&&kinds.includes(v.kind)&&typeof v.item==='string'&&/^[\w-]{1,60}$/.test(v.item)&&
    Number.isSafeInteger(v.at)&&v.at>0&&v.at<8640000000000000&&
    Object.entries(v).every(([p,x])=>['kind','item','at'].includes(p)||Number.isFinite(x)&&x>=0&&(
     p==='score'&&x<=1||p==='speed'&&rates.includes(x)||
     Number.isSafeInteger(x)&&(['hint','done','guided'].includes(p)&&x<=1||p==='ms'&&x<=120000||['attempt','plays'].includes(p)&&x<=1000000)))
  })
 }
 function write(patch){
  const next={...read(),...patch}
  try{
   if(!valid(next))throw Error()
   falaStorage.setItem(key,JSON.stringify(next));return true
  }catch{alert('No se guardó este cambio. Comprueba el espacio y el perfil activo.');return false}
 }
 const id=()=>window.FALA_CLOUD.uuid()
 function event(kind,item,fields={},patch={}){
  return write({...patch,['e-'+id()]:{at:Date.now(),kind,item:String(item),...fields}})
 }
 const events=(days=0,now=Date.now())=>Object.entries(read()).filter(([,e])=>e?.kind&&e.at<=now&&(!days||now-e.at<=days*86400000)).map(([eventId,e])=>({...e,eventId})).sort((a,b)=>a.at-b.at)
 function projection(rows,now=Date.now()){
  const skills={},last=new Map()
  for(const e of rows){
   if(e.score==null||['voz','grabación'].includes(e.kind)||['diálogo','dictado','hueco','selección'].includes(e.kind)&&!e.plays)continue
   const name=['diálogo','dictado','selección','hueco'].includes(e.kind)?'Escucha':e.kind==='orden'||e.kind==='gramática'?'Escritura':
    ['oral','sombra'].includes(e.kind)?'Autoevaluación oral':e.kind==='clínico'?'Comunicación clínica':'Conversación'
   const s=skills[name]??={n:0,total:0,weight:0,errors:0,retained:0,retests:0,items:new Set()}
   const assisted=e.guided||e.hint||e.attempt>1
   const reliability=assisted ? .25 : name==='Autoevaluación oral' ? .35 : 1
   const w=Math.pow(.5,Math.max(0,now-e.at)/2592000000)*reliability
   s.n++;s.total+=w*e.score;s.weight+=w;s.items.add(e.item)
   if(e.score<.5)s.errors++
   const k=name+':'+e.item,prior=last.get(k)
   if(prior&&e.at-prior.at>=86400000&&!e.hint&&!e.guided){s.retests++;s.retained+=Number(e.score===1)}
   last.set(k,e)
  }
  for(const s of Object.values(skills)){
   s.confidence=s.weight>=3&&s.items.size>=3?'varias muestras':'evidencia limitada'
   s.score=s.total/s.weight
  }
  return {version:3,skills}
 }
 let task=null,clock=null,deadline=0,compareUrls=[],batch=[]
 function leave(){
  document.querySelectorAll('#lab audio').forEach(a=>a.pause())
  S.cancel();clearInterval(clock);task=null
  for(const u of compareUrls)URL.revokeObjectURL(u)
  compareUrls=[]
 }
 function stop(){
  stopSound()
  document.querySelectorAll('#lab audio').forEach(a=>a.pause())
 }
 function page(title,body){
  studyLeave();stop();release();clearInterval(examTick)
  document.querySelector('aside').innerHTML=menu(13);scrollTo(0,0)
  A.innerHTML='<section id="lab"><header><strong>FALA · pt-BR</strong><button onclick="'+(title==='Hablar'?'go(13)':'Lab.home()')+'">'+(title==='Hablar'?'Practicar':'Hablar')+'</button></header><h1>'+esc(Immerse.label(title,true))+'</h1>'+body+'</section>'
 }
 const button=(label,action,css='')=>'<button class="'+css+'" onclick="Lab.'+action+'">'+esc(Immerse.label(label))+'</button>'
 const opt=(values,current)=>values.map(([v,t])=>'<option value="'+v+'" '+(v===current?'selected':'')+'>'+esc(t)+'</option>').join('')
 function speed(){
  return '<label>Velocidad <select onchange="Lab.setting(\'speed\',+this.value)">'+opt(rates.map(r=>[r,r+'×']),read().speed||1)+'</select></label>'
 }
 function setting(k,v){write({[k]:v})}
 function reviewSet(mode){
  const data=read(),due=new Set(queue()),recent=events(90)
  const missed=new Set(recent.filter(e=>e.score===0&&e.kind!=='voz').map(e=>+e.item))
  const all=cards(),limit=Math.max(2,Math.floor((profile.minutes||5)/2))
  const chosen=all.filter(i=>mode==='favoritos'?data['fav-'+i]:mode==='errores'?missed.has(i):mode==='médico'?owner[i]>=102&&owner[i]<126||owner[i]>=138&&owner[i]<144:due.has(i))
  batch=chosen.sort((a,b)=>(memory[a]?.due??Infinity)-(memory[b]?.due??Infinity)||a-b).slice(0,limit)
  if(!batch.length){el('labEmpty').textContent='Sin frases disponibles en esta categoría.';return}
  const k=batch.shift()
  if(mode==='oral')practice(k,false,true)
  else listen(k,mode==='escrito'?'orden':'dictado',true)
 }
 function home(){
  const level=read().level||1
  page('Hablar','<article><small>PRÁCTICA DE HOY</small><h2>'+ (level>1?'Vamos praticar?':'¿Qué quieres practicar?')+'</h2>'+recommend()+'</article>'+
   uiLinks([[15,'Pronunciación','Lab.practice()'],[5,'Shadowing','Lab.shadow()'],[6,'Conversaciones','Lab.scenes(false)'],[9,'FALA Med','Lab.scenes(true)'],[5,'Escucha y dictado','Lab.listen()'],[6,'Comprender diálogos','Lab.dialogue()'],[8,'Construir frases','Lab.grammar()'],[10,'Buscar y repasar','Lab.search()'],[13,'Evolución oral','Lab.stats()'],[15,'Mis grabaciones','voiceHistoryHome()'],[6,'Escenas y rúbricas','oralHome()']])+
   '<article><h2>Repaso por modalidad</h2>'+['oral','auditivo','escrito','médico','favoritos','errores'].map(m=>button(m,"reviewSet('"+m+"')")).join('')+'<p id="labEmpty" role="status"></p></article>'+
   '<article><h2>Inmersión</h2><label>Ayudas del laboratorio <select onchange="Lab.setting(\'level\',+this.value);Lab.home()">'+opt([1,2,3,4].map((x,i)=>[x,['Español + portugués','Português com ajuda','Português prioritário','Imersão em português'][i]]),level)+'</select></label>'+speed()+
   '<details><summary>Micrófono y privacidad</summary><p id="labCaps">Consultando funciones…</p><p>Grabar guarda la voz solo en este dispositivo si marcas la casilla. Transcribir inicia otra escucha y pide permiso antes de usar servicios potencialmente externos. No conservamos el texto reconocido. Solo se guarda la coincidencia si tú la registras. Evita datos personales.</p></details></article>')
  const status=el('labCaps')
  S.capabilities().then(c=>{if(status?.isConnected)status.textContent=(c.record?'Grabador compatible, sujeto a permiso':'Grabador no disponible')+' · '+(c.local?'Modelo local pt-BR detectado':c.service?'Servicio de voz sujeto a disponibilidad':'Sin reconocimiento detectado')+' · '+(c.synth?'Síntesis local pt-BR':window.FALA_SPEECH?'Voz local según instalación':'Sin voz local pt-BR detectada')})
 }
 function cards(){return deck.map((_,i)=>i).filter(i=>sounds.includes(deck[i][1]))}
 function pick(){
  const available=cards(),history=events(),used=new Map()
  for(const e of history)if(/^\d+$/.test(e.item))used.set(+e.item,e)
  const due=queue().filter(k=>memory[k]&&available.includes(k))
  const weak=available.filter(k=>used.get(k)?.score<.5)
  return due[0]??weak[0]??available.find(k=>!used.has(k))??available[0]
 }
 function recommend(){
  const data=read(),resume=catalog().findIndex(s=>data['turn-'+s.id]>0)
  if(resume>=0)return button('Retomar · '+catalog()[resume].name,'talk('+resume+')','row')
  if(profile.focus===2)return button('Entrevista guiada · prioridad médica','scenes(true)','row')
  const k=pick(),skills=projection(events(90)).skills
  const audio=skills.Escucha?.score<.7||profile.focus!==1
  return button((audio?'Dictado':'Repetición oral o escrita')+' · '+(memory[k]?.due<=Date.now()?'repaso vencido':'día '+(owner[k]+1)),(audio?'listen':'practice')+'('+k+')','row')
 }
 function media(t){
  return '<p><small>'+(sounds.includes(t)?'Audio original':'Síntesis local si está instalada')+'</small></p>'+button('▶ Ouvir','play()','cta')+button('0,75×','play(.75)')+button('1×','play(1)')+speed()
 }
 function play(rate){
  if(!task||el('rec')?.disabled||capture?.state==='recording'||S.busy())return
  stop()
  const active=task,speed=rate||read().speed||1
  say(active.prompt,speed,()=>{if(task===active){task.plays++;task.lastSpeed=speed}})
 }
 function entry(){
  return '<label for="labInput">Resposta · pt-BR</label><textarea id="labInput" lang="pt-BR" maxlength="600" rows="2" autocomplete="off"></textarea><div id="labSpeech"></div><p id="labLive" role="status"></p><div id="labCompare"></div>'
 }
 function bind(t){
  task={plays:0,hint:0,attempt:0,...t}
  const area=el('labSpeech'),item=task
  if(!area)return
  S.capabilities().then(c=>{
   if(item!==task||!area.isConnected)return
   area.innerHTML=c.permission==='denied'?'Micrófono bloqueado. Puedes escribir.':
    (c.local?button('Transcribir · local','recognize(true)'):'')+(c.service&&navigator.onLine!==false?button('Transcribir · servicio externo','recognize(false)'):'')||'Sin reconocimiento disponible. Puedes escribir.'
  })
 }
 function recognize(local){
  if(!task||el('rec')?.disabled||capture?.state==='recording'||S.busy())return
  stop()
  const t=task,live=el('labLive'),input=el('labInput')
  el('labCompare').replaceChildren()
  const promise=S.start(local,(rows,partial)=>{
   if(task!==t)return
   const best=rows[0]
   if(partial){live.textContent='Escuchando… '+best.text;return}
   input.value=best.text.slice(0,600)
   t.voice=input.value
   t.hint=1
   const diff=S.compare(t.answers,input.value)
   live.textContent=(best.confidence!=null&&best.confidence<.6?'Confianza baja. Revisa ruido o micrófono. ':'')+rows.slice(1).map(x=>'Otra lectura: '+x.text).join(' ')
   if(diff){
    t.match=diff.coverage
    el('labCompare').innerHTML='<b>Modelo · '+esc(diff.text)+'</b><p>'+diff.edits.map(([op,x,y])=>esc(op==='igual'?x:op+' ['+x+' → '+y+']')).join(' ')+'</p><p>Cobertura '+Math.round(diff.coverage*100)+' % · WER '+Math.round(diff.wer*100)+' %. Comparación textual, sin valoración fonética. '+(diff.cost?'Escucha y repite.':'')+'</p>'+button('Registrar coincidencia','keep(this)')
   }
  },error=>{
   if(task!==t)return
   el('labStop')?.remove()
   if(error)live.textContent='No se obtuvo texto. Prueba otra vez o escribe. No se registró ningún error de aprendizaje.'
  })
  if(S.busy()){
   live.innerHTML='<strong>● Escuchando</strong>'
   const controls=document.createElement('div');controls.id='labStop'
   controls.innerHTML=button('Detener','endSpeech()')+button('Cancelar','cancelSpeech()')
   live.after(controls)
  }
  return promise
 }
 function endSpeech(){S.stop()}
 function cancelSpeech(){S.cancel();el('labStop')?.remove();if(el('labLive'))el('labLive').textContent='Escucha cancelada.'}
 function typed(){
  const d=S.compare(task.answers,el('labInput').value)
  el('labLive').textContent=d?'Texto escrito · '+d.edits.map(([op,a,b])=>op==='igual'?a:op+' ['+a+' → '+b+']').join(' '):'Escribe la frase que escuchaste.'
 }
 function keep(b){if(task&&event('voz',task.item,{score:task.match}))b.disabled=true}
 function help(){if(task)task.hint=1}
 function hints(text,title='Ayuda'){
  return '<details ontoggle="if(this.open)Lab.help()"><summary>'+esc(title)+'</summary><p>'+esc(text)+'</p></details>'
 }
 function shadow(){
  page('Shadowing','<article><p>Escucha la frase. Sigue su ritmo con auriculares y repítela al terminar. Graba tu versión por separado. Elige la duración de la sesión.</p>'+[3,5,10,15].map(m=>button(m+' min','timed('+m+')')).join('')+'</article>')
 }
 function timed(m){deadline=Date.now()+60000*m;practice(pick(),true)}
 function practice(k=C.focus[0][0],shadow=false,reviewing=false){
  const [es,pt]=deck[k],level=read().level||1,f=C.focus.find(x=>x[0]===k)
  const past=events().filter(e=>e.item===String(k)&&['oral','sombra'].includes(e.kind))
  page(shadow?'Shadowing':'Pronunciación','<article>'+(shadow?'<strong id="labClock"></strong>':'<label>Objetivo <select onchange="Lab.practice(+this.value)">'+opt([...C.focus.map(([i,n])=>[i,n]),...(!f?[[k,'Día '+(owner[k]+1)]]:[])],k)+'</select></label>')+
   '<h2 lang="pt-BR">'+esc(pt)+'</h2>'+(level===1?'<p>'+esc(es)+'</p>':hints(es,'Ajuda em espanhol'))+
   (f?(level<3?'<p>'+esc(f[2])+'</p>':hints(f[2],'Dica')):'')+media(pt)+'<p>'+(level===1?'Escucha, repite y compara con el modelo.':'Ouça, repita e compare com o modelo.')+'</p></article>'+
   recorder+'<article>'+button('Medir duración y señal','analyze(this)')+'<p role="status" id="labAcoustic"></p>'+button('Primera y última toma','history()')+'<div id="labHistory"></div>'+entry()+button('Comparar texto escrito','typed()')+'<p>Autoevaluación · '+past.length+' intentos anteriores</p><div id="labRate">'+button('Repetir','rate(0)')+button('Con ayuda','rate(.5)')+button('Sin ayuda','rate(1)')+'</div>'+
   button('Próxima frase','next()')+'</article>')
  bind({reviewing,kind:shadow?'sombra':'oral',item:k,prompt:pt,answers:[pt]})
  if(shadow){
   const tick=()=>{let sec=Math.max(0,Math.ceil((deadline-Date.now())/1000));el('labClock').textContent=sec?Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'):'Sesión terminada · guarda tu último intento';if(!sec)clearInterval(clock)}
   clock=setInterval(tick,500);tick()
  }
 }
 function group(){return task&&'lab:'+task.item}
 function recorded(ms){if(task)event('grabación',task.item,{ms})}
 async function analyze(b){
  const output=el('labAcoustic'),audio=el('take')
  if(!audio?.src||!window.AudioContext){output.textContent='Primero graba una toma compatible.';return}
  b.disabled=true
  let ctx
  try{
   ctx=new AudioContext()
   const data=await ctx.decodeAudioData(await (await fetch(audio.src)).arrayBuffer())
   const signal=data.getChannelData(0),step=Math.floor(data.sampleRate*.025)
   let low=0,pauses=0,energy=0
   for(let i=0;i<signal.length;i+=step){
    let sum=0
    for(let j=i;j<Math.min(i+step,signal.length);j++)sum+=signal[j]**2
    energy+=sum
    low=sum/step<.0001?low+1:0
    if(low===12)pauses++
   }
   const rms=Math.sqrt(energy/signal.length)
   output.textContent=data.duration.toFixed(1)+' s · '+(rms?Math.round(20*Math.log10(rms))+' dBFS RMS':'sin señal')+' · '+pauses+' intervalos de al menos 300 ms por debajo de −40 dBFS, incluidos inicio y fin. Medición local del primer canal, sensible al ruido. Sin nota fonética.'
  }catch{output.textContent='No se pudo analizar este formato. Puedes escuchar la toma.'}
  finally{b.disabled=false;await ctx?.close().catch(()=>{})}
 }
 async function history(){
  const target=el('labHistory'),g=group()
  stop();for(const u of compareUrls)URL.revokeObjectURL(u);compareUrls=[]
  try{
   const rows=(await window.FALA_VOICE.list()).filter(t=>t.group===g)
   if(!target.isConnected)return
   target.textContent=rows.length+' tomas locales'
   for(const [label,t] of [['Primera',rows.at(-1)],['Última',rows.length>1&&rows[0]]]){
    if(!t)continue
    const audio=document.createElement('audio'),url=URL.createObjectURL(t.blob)
    compareUrls.push(url);audio.src=url;audio.controls=true;target.append(label,audio)
   }
  }catch{target.textContent='No se pudo abrir el historial.'}
 }
 function rate(score){
  if(task.rated)return
  if(event(task.kind,task.item,{score,plays:task.plays,hint:task.hint})){
   task.rated=true;el('labRate').textContent='Autoevaluación registrada.'
   if(!score)review(task.item,0)
  }
 }
 function review(k,g){
  const prev=memory[k]
  // Replaying an already successful card cannot advance its interval again.
  if(g&&prev?.due>Date.now())return
  if(!g&&prev?.step===0&&Date.now()-prev.last<600000)return
  memory[k]=rateAdaptive(k,g);save()
 }
 function next(){
  if(task.reviewing){
   if(!batch.length)return page('Fin del repaso','<article>Has llegado al final de la tanda. Solo se registraron tus respuestas.</article>')
   const k=batch.shift()
   return task.kind==='oral'?practice(k,false,true):listen(k,task.kind,true)
  }
  const list=cards(),k=list[(list.indexOf(task.item)+1)%list.length]
  if(task.kind==='sombra'&&Date.now()>=deadline)return home()
  if(['oral','sombra'].includes(task.kind))return practice(k,task.kind==='sombra')
  listen(k,task.kind)
 }
 function mix(values){
  const a=values.slice()
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a
 }
 function tiles(text){
  return '<div>'+mix(text.split(/\s+/)).map(w=>button(w,'append(this)')).join('')+button('↺','reset(this)')+'</div>'
 }
 function append(b){const i=el('labInput');i.value=(i.value+' '+b.textContent).trim();b.disabled=true;help()}
 function reset(b){el('labInput').value='';b.parentElement.querySelectorAll('button').forEach(x=>x.disabled=false)}
 function dialogue(i=0){
  const [audio,question,right,b,c,why]=C.listening[i]
  page('Comprender diálogos','<article><small>'+(audio>=72?'FALA MED · DATOS FICTICIOS':'COMPREENSÃO')+'</small><h2>'+esc(question)+'</h2>'+media(sounds[audio])+
   mix([2,3,4]).map(n=>button(C.listening[i][n],'answerAudio('+i+','+n+')','row')).join('')+
   hints(sounds[audio],'Transcrição')+'<p role="status" id="labResult"></p>'+button('Próximo','dialogue('+((i+1)%C.listening.length)+')')+'</article>')
  bind({kind:'diálogo',item:'audio-'+audio,prompt:sounds[audio],why,answers:[right]})
 }
 function answerAudio(i,n){check(C.listening[i][n])}
 function listen(k=pick(),mode='dictado',reviewing=false){
  const [es,pt]=deck[k],blank=pt.split(' '),index=blank.reduce((max,w,i)=>w.length>blank[max].length?i:max,0)
  const answer=mode==='hueco'?blank[index]:pt
  blank[index]='_____'
  const choices=mix([k,...mix(cards().filter(i=>deck[i][1]!==pt)).slice(0,2)])
  page('Escucha y dictado','<article><label>Actividad <select onchange="Lab.listen('+k+',this.value)">'+opt(['dictado','selección','hueco','orden'].map(x=>[x,x]),mode)+'</select></label>'+
   '<h2>'+((read().level||1)>1?'Ouça e responda':'Escucha y responde')+'</h2>'+media(pt)+
   (mode==='hueco'?'<p>'+esc(blank.join(' '))+'</p>':'')+
   (mode==='selección'?choices.map(i=>button(deck[i][1],'choose('+i+')','row')).join(''):entry()+(mode==='orden'?tiles(pt):'')+button('Comprobar','check()','cta'))+
   hints(es,'Pista en español')+hints(pt,'Mostrar frase')+'<p id="labResult" role="status"></p>'+button('Siguiente','next()')+'</article>')
  bind({reviewing,kind:mode,item:k,answers:[answer],prompt:pt})
 }
 function choose(i){check(deck[i][1])}
 function grammar(i=0){
  const [item,title,prompt,a,b,why]=C.grammar[i]
  page('Construir frases','<article><label>Tema <select onchange="Lab.grammar(+this.value)">'+opt(C.grammar.map((g,n)=>[n,g[1]]),i)+'</select></label><h2>'+esc(prompt)+'</h2>'+entry()+
   button('Revisar','check()','cta')+'<details ontoggle="if(this.open)Lab.help()"><summary>Construir con palabras</summary>'+tiles(a)+'</details><p id="labResult" role="status"></p>'+
   button('Siguiente','grammar('+((i+1)%C.grammar.length)+')')+'<button onclick="languageHome()">Conjugaciones y corrección</button></article>')
  bind({kind:'gramática',item,answers:[a,b],why})
 }
 function check(value=el('labInput').value){
  const t=task,feedback=el('labResult')
  if(!t||t.solved)return
  if(!value.trim())return
  if(['diálogo','dictado','selección','hueco'].includes(t.kind)&&!t.plays)t.hint=1
  const generated=!!t.voice
  const ok=t.answers.some(a=>S.words(a).join(' ')===S.words(value).join(' ')&&(t.item!=='pergunta'||value.trim().endsWith('?')))
  if(t.kind==='gramática'&&!ok){
   help();feedback.textContent='Alternativa no evaluada. Ejemplo: '+t.answers[0]+' · '+t.why;return
  }
  t.attempt++
  const hint=t.hint||Number(generated)
  if(!generated&&!event(t.kind,t.item,{score:Number(ok),hint,plays:t.plays,speed:t.lastSpeed||read().speed||1,attempt:t.attempt}))return
  if(!generated&&typeof t.item==='number'&&t.attempt===1&&t.plays&&!hint&&t.kind!=='orden')review(t.item,ok?1:0)
  t.solved=ok
  feedback.textContent=(ok?'Coincide. '+(t.why||''): 'No coincide con el modelo. Escucha de nuevo.')+(generated?' Transcripción sin calificación.':'')
 }
 function catalog(){
  return oralScenes.map(([name,group,level,turns],i)=>({id:'base-'+i,name,medical:group==='clínico',level,turns:turns.map(([prompt,goal,answer,why])=>({prompt,goal,answers:[answer],why}))}))
   .concat(C.scenes.map(([id,name,p,g,a,b,q,h,c,d])=>({id,name,medical:id.startsWith('med-'),level:id.startsWith('med-')?'Intermedio':'Inicial',
    turns:[{prompt:p,goal:g,answers:[a,b],why:g},{prompt:q,goal:h,answers:[c,d],why:h}]})))
 }
 function scenes(medical){
  const data=read()
  page(medical?'FALA Med · Simulador clínico':'Conversaciones','<p>'+(medical?'Practica el lenguaje con personajes ficticios. No introduzcas datos de pacientes. No se evalúan decisiones clínicas.':'Diálogos guiados con respuestas previstas. Puedes pedir una aclaración.')+'</p>'+
   (medical?'<button onclick="advancedHome()">Estaciones clínicas</button><button onclick="go(9)">Vocabulario médico</button>':'')+
   catalog().map((s,i)=>s.medical===medical?button(s.name+' · '+s.level+(data['turn-'+s.id]?' · continuar':''),'talk('+i+')','row'):'').join(''))
 }
 function talk(i){
  const scene=catalog()[i],data=read(),branch=C.branches[scene.id]
  const saved=data['turn-'+scene.id]||0,n=saved<scene.turns.length||saved===2&&branch?saved:0
  const fork=n===2&&branch
  const turn=fork?{prompt:branch[1],goal:branch[2],answers:branch.slice(3),why:branch[2]}:scene.turns[n]||scene.turns[0]
  if(!n&&branch)turn.answers.push(branch[0])
  const guided=(data.level||1)<=2
  page(scene.name,'<article><small>'+(scene.medical?'FALA MED · SIMULACIÓN FICTICIA':'DIÁLOGO')+' · '+(fork?2:scene.turns[n]?n+1:1)+' / '+scene.turns.length+'</small>'+
   '<h2 lang="pt-BR">'+esc(turn.prompt)+'</h2>'+media(turn.prompt)+(guided?'<p>'+esc(turn.goal+(!n&&branch?' · También puedes cambiar el rumbo de la conversación.':''))+'</p>':hints(turn.goal,'Objetivo'))+
   '<button onclick="Academy.editWord(&quot;&quot;,&quot;&quot;,this.parentNode.querySelector(&quot;h2&quot;).textContent)">Guardar frase</button>'+entry()+button('Responder','reply()','cta')+button('Pode repetir?','clarify()')+
   '<details '+(data.level===1?'open':'')+' ontoggle="if(this.open)Lab.help()"><summary>Respuestas guiadas</summary>'+turn.answers.map((a,j)=>button(a,'guided('+j+')','row')).join('')+tiles(turn.answers[0])+'</details>'+
   '<div id="labResult" role="status"></div></article>'+recorder)
  bind({...turn,item:scene.id+'-'+n,i,n:fork?1:scene.turns.indexOf(turn),branch,scene,kind:scene.medical?'clínico':'cotidiano'})
 }
 function clarify(){
  help();el('labResult').textContent='Claro! '+task.prompt+' · '+task.goal;play(.75)
 }
 function guided(j){help();el('labInput').value=task.answers[j];reply()}
 function reply(){
  const t=task,feedback=el('labResult'),value=el('labInput').value
  if(!t||t.solved||!value.trim())return
  const match=t.answers.find(a=>S.words(a).join(' ')===S.words(value).join(' '))
  if(!match){
   feedback.textContent='No puedo verificar esa variante. Intenta reformular o abre las respuestas guiadas. '+t.goal
   help();return
  }
  const done=t.n+1===t.scene.turns.length,alternate=t.n===0&&match===t.branch?.[0]
  if(!event(t.kind,t.item,{score:1,guided:Number(!!t.hint||!!t.voice),done:Number(done)},{['turn-'+t.scene.id]:done?0:alternate?2:t.n+1}))return
  t.solved=true
  feedback.innerHTML='<p>Modelo reconocido · '+esc(alternate?'Nueva ruta':t.why)+'</p>'+(done?'<b>Conversa concluída!</b> '+button('Otra escena','scenes('+t.scene.medical+')'):button('Continuar','talk('+t.i+')','cta'))
 }
 function stats(days=30){
  const rows=events(days),m=projection(rows),takes=rows.filter(e=>e.kind==='grabación'),matches=rows.filter(e=>e.kind==='voz')
  const listen=rows.filter(e=>['dictado','hueco','selección'].includes(e.kind)&&e.attempt===1)
  const first=listen.filter(e=>!e.hint&&e.plays)
  const misses=new Map()
  for(const e of rows)if(e.score===0&&e.kind!=='voz'&&/^\d+$/.test(e.item)&&deck[e.item])misses.set(e.item,(misses.get(e.item)||0)+1)
  const repeats=[...misses].filter(([,n])=>n>1).sort((a,b)=>b[1]-a[1]).slice(0,4)
  page('Evolución oral','<div class="pick">'+[7,30,90,0].map(d=>button(d?d+' días':'Todo','stats('+d+')')).join('')+'</div><article><h2>Actividad registrada</h2><p>'+takes.length+' grabaciones · '+Math.round(takes.reduce((n,t)=>n+t.ms,0)/1000)+' s grabados · '+rows.filter(e=>e.done).length+' conversaciones completas</p><p>Escucha sin pistas al primer intento · '+first.filter(e=>e.score===1).length+' de '+first.length+' · '+rows.filter(e=>e.hint).length+' intentos con apoyo</p><p>Transcripción aproximada · '+(matches.length?Math.round(matches.reduce((n,t)=>n+t.score,0)*100/matches.length)+' % de cobertura en '+matches.length+' muestras':'sin muestras')+'</p></article><article><h2>Práctica reciente · V3</h2>'+
   (Object.entries(m.skills).map(([name,s])=>'<h3>'+name+'</h3><p>'+s.n+' intentos · '+s.confidence+' · '+s.errors+' para revisar · '+s.retained+'/'+s.retests+' recuperados en otro día</p>').join('')||'Faltan intentos para mostrar resultados.')+(repeats.length?'<h3>Repetir</h3>'+repeats.map(([k,n])=>button(deck[k][1]+' · '+n+' dificultades','practice('+k+')','row')).join(''):'')+'<p>Las rutas guiadas y las autoevaluaciones son orientativas. No miden fluidez ni pronunciación fonética.</p></article>')
 }
 function lexical(i){
  go(10)
  const box=document.querySelector('#lexBody input')
  box.value=lexicon[i][0];box.dispatchEvent(new Event('input'))
 }
 function search(){
  page('Buscar y repasar','<label>Português / Español<input type="search" id="labQuery" oninput="Lab.filter()" maxlength="90"></label>'+button('Favoritos','filter(true)')+'<div id="labResults"></div><button onclick="Academy.words()">Mi vocabulario privado</button>')
  filter()
 }
 function toggle(k){setting('fav-'+k,!read()['fav-'+k]);filter()}
 function filter(fav=false){
  const q=S.fold(el('labQuery').value),data=read(),matches=x=>S.fold(x).includes(q)
  const results=[],add=(name,html)=>{if(html.length)results.push('<h2>'+name+'</h2>'+html.slice(0,24).join('')+(html.length>24?'<small>Afina tu búsqueda para ver más.</small>':''))}
  if(!fav){
   if(q){
    add('Léxico',lexicon.flatMap(([pt,es,cat],i)=>matches([pt,es,cat].join(' '))?[button(pt+' · '+es,'lexical('+i+')','row')]:[]))
    add('Bloques',titles.flatMap((title,i)=>blockNames.flatMap((name,b)=>matches(title+' '+name+' '+(i+1))?['<button class="row" onclick="go(1,'+i+');workshop('+i+','+b+')">'+esc(title+' · '+name)+'</button>']:[])))
    add('Biblioteca',assets.filter(x=>x.endsWith('.pdf')&&matches(x)).map(x=>'<a target="_blank" rel="noopener" class="row" href="'+esc(x)+'">'+esc(x)+'</a>'))
    add('Pronunciación',C.focus.flatMap(([k,title,note])=>matches(title+' '+note)?[button(title,'practice('+k+')')]:[]))
   }
   add('Personal',Object.entries(data).filter(([k,v])=>k.startsWith('word-')&&matches(v.join(' '))).map(([,v])=>hints(v.slice(1).join(' · '),v[0])))
   add('Curso',titles.flatMap((x,i)=>matches(x+' '+(i+1))?['<button class="row" onclick="go(1,'+i+')">'+esc(x)+'</button>']:[]))
   add('Conversación',catalog().flatMap((s,i)=>matches(s.name+' '+s.turns.map(t=>t.prompt+' '+t.goal).join(' '))?[button(s.name,'talk('+i+')','row')]:[]))
   add('Gramática',C.grammar.flatMap((g,i)=>matches(g.join(' '))?[button(g[1],'grammar('+i+')')]:[]))
  }
  add('Frases',deck.flatMap(([es,pt],i)=>{return fav?!data['fav-'+i]?[]:[row()]:matches(es+' '+pt)?[row()]:[]
   function row(){return '<article>'+esc(pt)+' · '+esc(es)+'<br>'+button(data['fav-'+i]?'★ Quitar':'☆ Favorito','toggle('+i+')')+button('Practicar','practice('+i+')')+'<button onclick="go(1,'+owner[i]+')">Día '+(owner[i]+1)+'</button></article>'}
  }))
  el('labResults').innerHTML=(results.join('')||'<p>Sin coincidencias</p>')+'<button onclick="go(3)">Biblioteca y audios</button><button onclick="go(10)">Diccionario</button>'
 }
 return {typed,reviewSet,lexical,analyze,events,dialogue,answerAudio,home,practice,shadow,timed,listen,grammar,scenes,talk,reply,guided,clarify,stats,search,filter,toggle,play,setting,help,rate,next,check,choose,append,reset,recognize,endSpeech,cancelSpeech,keep,group,history,recorded,leave,valid,catalog,projection,recommend}
})()
document.addEventListener('play',e=>{
 if(e.target?.tagName!=='AUDIO'||!e.target.closest('#app'))return
 if(SpeechLab.busy()||capture?.state==='recording'){e.target.pause();return}
 stopSound()
 document.querySelectorAll('#app audio').forEach(a=>{if(a!==e.target)a.pause()})
},true)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  Lab.cancelSpeech();stopSound()
  if(capture?.state==='recording')capture.stop()
  stream?.getTracks().forEach(t=>t.stop())
 }
})

// UI and persistence adapter. Only numeric outcomes and catalog IDs leave the notebook.
const Academy=window.Academy=(()=>{
 const E=Assessment,C=AcademicContent,F='falaAssessment1'
 const by=id=>document.getElementById(id),safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
 const button=(name,fn,css='')=>'<button class="'+css+'" onclick="Academy.'+safe(fn)+'">'+safe(Immerse.label(name))+'</button>'
 const options=(list,index)=>list.map((s,i)=>'<option value="'+i+'" '+(i===index?'selected':'')+'>'+safe(s)+'</option>').join('')
 const choose=(id,label,list,index=0)=>'<label>'+safe(label)+'<select id="'+id+'">'+options(list,index)+'</select></label>'
 const date=at=>new Date(at).toLocaleDateString('es-PE')
 const uuid=()=>window.FALA_CLOUD.uuid()
 const book=()=>window.FALA_BOOK?.read()||{}
 const synced=()=>JSON.parse(falaStorage.getItem(F)||'{}')
 const history=()=>Object.entries(synced()).map(([id,row])=>({...row,id})).sort((a,b)=>b.at-a.at)
 const plain=o=>o&&typeof o==='object'&&!Array.isArray(o)
 const bounded=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 const identifier=k=>typeof k==='string'&&/^[a-f0-9]{32}$/.test(k)
 const item=k=>typeof k==='string'&&/^[a-z]+(-[a-z0-9]+)+$/.test(k)&&k.length<=80
 const time=t=>bounded(t,8640000000000000)
 const durations=[5,10,15,20,30,45,60]
 let cache,interval=null,writingClock=null
 const bank=()=>cache??=buildAssessmentBank()
 const status={ok:'Coincide',miss:'Revisar',blank:'Sin respuesta',unknown:'Alternativa no evaluada',self:'Autoevaluación'}
 function validSummary(data){
  return plain(data)&&Object.entries(data).every(([id,r])=>identifier(id)&&plain(r)&&r.v===1&&time(r.at)&&bounded(r.mode,3)&&durations.includes(r.minutes)&&bounded(r.skill+1,8)&&typeof r.complete==='boolean'&&
   Array.isArray(r.results)&&r.results.length>0&&r.results.length<=48&&r.results.every(p=>Array.isArray(p)&&p.length===2&&item(p[0])&&Object.hasOwn(status,p[1]))&&new Set(r.results.map(p=>p[0])).size===r.results.length&&Object.keys(r).every(k=>['v','mode','at','minutes','skill','results','complete'].includes(k)))
 }
 function validAttempt(t){
  if(!plain(t)||!identifier(t.id)||t.v!==1||!durations.includes(t.minutes)||!bounded(t.mode,3)||!Number.isInteger(t.skill)||!bounded(t.skill+1,8)||!bounded(t.seed,4294967295)||!time(t.start)||!time(t.end)||!time(t.deadline)||t.deadline!==t.start+t.minutes*60000||typeof t.adaptive!=='boolean'||!Array.isArray(t.ids)||!bounded(t.limit,48)||!t.ids.length||t.ids.length>t.limit||!bounded(t.index,t.ids.length-1)||new Set(t.ids).size!==t.ids.length||!t.ids.every(k=>item(k)&&bank().has(k)))return false
  return plain(t.marks)&&Object.entries(t.marks).every(([k,v])=>t.ids.includes(k)&&typeof v==='boolean')&&plain(t.answers)&&Object.entries(t.answers).every(([k,x])=>t.ids.includes(k)&&(typeof x==='string'&&x.length<=4000||bounded(x,50)||Array.isArray(x)&&x.length<=20&&x.every(n=>bounded(n+1,50))))
 }
 function validBook(data){
  if(!plain(data))return false
  return Object.entries(data).every(([k,x])=>{
   if(k==='active')return validAttempt(x)
   if(/^past-[a-f0-9]{32}$/.test(k))return validAttempt(x)&&x.end>0&&k==='past-'+x.id
   return validateExtra(k,x)
  })
 }
 function warn(){
  const node=by('acNotice')
  if(node)node.textContent='No se guardó el cambio. Conserva esta pantalla y revisa el espacio o si hay otra pestaña abierta.'
  else alert('No se guardó el cambio. Revisa el almacenamiento del dispositivo.')
  return false
 }
 function store(patch){
  const data={...book(),...patch}
  for(const k in patch)if(patch[k]===undefined)delete data[k]
  try{window.FALA_BOOK.write(data);return true}catch{return warn()}
 }
 function leave(){
  clearInterval(interval);interval=null;writingClock=null
 }
 function page(title,body){
  studyLeave();release();stopSound();clearInterval(examTick)
  document.querySelector('aside').innerHTML=menu(13)
  A.innerHTML='<section id="academy"><header><strong>FALA · '+safe(Courses.current.name)+' · 3.0</strong>'+button(title==='Evaluaciones'?'Practicar':'Evaluaciones',title==='Evaluaciones'?'back()':'home()')+'</header><h1 tabindex="-1">'+safe(Immerse.label(title,true))+'</h1><p role="alert" id="acNotice"></p>'+body+'</section>'
  document.querySelector('#academy h1')?.focus?.();scrollTo(0,0)
 }
 function back(){go(13)}
 const minutes=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')
 function home(){
  const active=book().active
  page('Evaluaciones','<article><small>DIAGNÓSTICO PERSONAL</small><h2>¿Por dónde empezar?</h2>'+
   (active?button('Retomar intento · '+active.ids.length+' preguntas','resume()','cta'):[5,15,45].map(m=>button(m+' min','setup(3,'+m+')',m===5?'cta':'')).join(''))+
   '<p>Estimación interna según tus respuestas. No acredita un nivel oficial.</p>'+
   button('Configurar examen','setup(1,15)')+button('Práctica con ayuda','setup(0,10)')+button('Simulacro','setup(2,30)')+'</article>'+
   uiLinks([[3,'Preparação Celpe-Bras','Academy.celpe()'],[3,'Lectura','Academy.library()'],[8,'Escritura','Academy.writers()'],[8,'Gramática aplicada','Academy.grammar()'],[15,'Oral','Academy.orals()'],[9,'FALA Med','Academy.med()'],[10,'Mi vocabulario','Academy.words()'],[4,'Repaso','Academy.reviewHome()'],[13,'Resultados','Academy.results()'],[2,'Informes y constancias','Academy.reports()'],[7,'Plan del día','Academy.plan()']])+
   '<details><summary>Evaluaciones del curso</summary><button onclick="diagnosticHome()">Diagnóstico original</button><button onclick="advancedHome()">Exámenes y estaciones</button><button onclick="checkpointHome()">Controles</button></details>')
 }
 function setup(mode=1,m=15,skill=-1){
  if(book().active)return resume()
  page(E.modes[mode],'<article><p>'+(mode===0?'Consulta la solución tras cada respuesta.':'Las soluciones se muestran al terminar. El tiempo sigue corriendo al salir, incluso sin conexión.')+' Los cambios se guardan en este perfil. El texto queda en el dispositivo y el ZIP. Si activaste Drive se sincronizan los resultados por pregunta.</p>'+
   choose('acMinutes','Tiempo',durations.map(x=>x+' min'),durations.indexOf(m))+
   '<label>Competencia<select id="acSkill">'+[-1,0,1,2,3,7].map(i=>'<option value="'+i+'" '+(i===skill?'selected':'')+'>'+(i<0?'Mixta':E.skills[i])+'</option>').join('')+'</select></label>'+
   '<p>La dificultad se ajusta al avanzar. Puedes marcar preguntas y volver a ellas. Para escritura y oral usa los laboratorios con rúbrica.</p>'+
   button('Comenzar','start('+mode+',+document.getElementById("acMinutes").value,+document.getElementById("acSkill").value)','cta')+'</article>')
 }
 function start(mode,durationIndex,skill,ids=[]){
  if(book().active)return resume()
  const now=Date.now(),t=E.start({id:uuid(),seed:now>>>0,minutes:durations[durationIndex],mode,skill,now,ids,adaptive:mode!==0&&!ids.length})
  if(!ids.length&&!E.extend(t,bank(),history(),now))return
  if(!t.adaptive&&!ids.length){
   const past=history()
   while(E.extend(t,bank(),past,now)){}
   t.index=0;t.limit=t.ids.length
  }
  if(!validAttempt(t))throw Error('Configuración no válida')
  if(store({active:t})){watch();resume()}
 }
 function update(action,redraw=false){
  const t=book().active
  if(!t)return false
  if(Date.now()>=t.deadline){submit(true);return false}
  const copy=JSON.parse(JSON.stringify(t));action(copy)
  if(!store({active:copy}))return false
  if(redraw)resume()
  return true
 }
 function answer(value){
  if(!update(t=>{t.answers[t.ids[t.index]]=value}))return
  const t=book().active,q=bank().get(t.ids[t.index])
  if(t.mode===0&&by('feedback')&&q.type!=='multiple'&&q.type!=='match'&&q.options.length)by('feedback').innerHTML=feedback(q,value)
 }
 function showFeedback(){
  const t=book().active
  if(!t||t.mode!==0)return
  const k=t.ids[t.index]
  by('feedback').innerHTML=feedback(bank().get(k),t.answers[k])
 }
 function multi(){
  answer([...document.querySelectorAll('#acOptions input:checked')].map(x=>+x.value))
 }
 function pairs(){answer([...document.querySelectorAll('#acOptions select')].map(x=>+x.value))}
 function mark(){update(t=>{const k=t.ids[t.index];t.marks[k]=!t.marks[k]},true)}
 function jump(i){update(t=>{if(i>=0&&i<t.ids.length)t.index=i},true)}
 function next(){
  const t=book().active
  if(!t)return
  if(t.index<t.ids.length-1)return jump(t.index+1)
  const copy=JSON.parse(JSON.stringify(t))
  if(!E.extend(copy,bank(),history(),Date.now()))return submit(false)
  if(store({active:copy}))resume()
 }
 function listen(){const t=book().active,q=bank().get(t.ids[t.index]);if(q.audio>=0)say(sounds[q.audio])}
 function expected(q){
  if(!q.options.length)return q.answer||q.why
  return [q.answer].flat().map(i=>q.options[i]).join(' · ')
 }
 function feedback(q,value){
  const grade=E.grade(q,value)
  if(grade==='blank')return ''
  return '<strong>'+status[grade]+'</strong><p>'+safe(expected(q))+'</p><p>'+safe(q.why)+'</p>'
 }
 function controls(q,v){
  if(q.type==='match')return q.parts.map((p,i)=>'<label>'+safe(p)+'<select onchange="Academy.pairs()"><option value="-1">—</option>'+options(q.options,v?.[i])+'</select></label>').join('')
  if(q.options.length){
   const multi=q.type==='multiple'
   return q.options.map((text,i)=>'<label class="acChoice"><input type="'+(multi?'checkbox':'radio')+'" name="choice" value="'+i+'" '+((multi?v?.includes?.(i):v===i)?'checked':'')+' onchange="Academy.'+(multi?'multi()':'answer('+i+')')+'"> '+safe(text)+'</label>').join('')
  }
  return (q.parts?'<p>'+safe(q.parts.join(' · '))+'</p>':'')+'<label>Resposta · pt-BR<textarea lang="pt-BR" maxlength="4000" spellcheck="false" oninput="Academy.answer(this.value)">'+safe(v)+'</textarea></label>'
 }
 function resume(){
  const t=book().active
  if(!t)return home()
  if(Date.now()>=t.deadline)return submit(true)
  const id=t.ids[t.index],q=bank().get(id),v=t.answers[id]??''
  const count=t.ids.filter(k=>E.grade(bank().get(k),t.answers[k])!=='blank').length
  page(E.modes[t.mode],'<div class="acBar"><b>'+count+' / '+t.limit+' respondidas como máximo</b><strong role="timer" id="acTimer"></strong></div><progress max="'+t.limit+'" value="'+count+'" aria-label="Respuestas"></progress>'+
   '<article><small>'+E.skills[q.skill]+' · '+(t.index+1)+'</small>'+(q.context?'<blockquote lang="pt-BR">'+safe(q.context)+'</blockquote>':'')+
   (q.audio>=0?button('▶ Escuchar original','listen()'):'')+'<h2>'+safe(q.prompt)+'</h2><div id="acOptions">'+controls(q,v)+'</div>'+(t.mode===0?button('Comprobar','showFeedback()'):'')+'<div id="feedback" role="status">'+(t.mode===0?feedback(q,v):'')+'</div>'+
   button(t.marks[id]?'★ Desmarcar':'☆ Revisar','mark()')+button('Siguiente','next()','cta')+'</article>'+
   '<nav aria-label="Preguntas abiertas">'+t.ids.map((k,i)=>button((t.marks[k]?'★ ':'')+(i+1)+(E.grade(bank().get(k),t.answers[k])!=='blank'?' ✓':''),'jump('+i+')',i===t.index?'cta':'')).join('')+'</nav>'+button('Entregar','submit(false)'))
  const tick=()=>{
   const remaining=t.deadline-Date.now()
   if(remaining<=0){clearInterval(interval);submit(true)}
   else by('acTimer').textContent=minutes(remaining)
  }
  interval=setInterval(tick,1000);tick()
 }
 function finalize(){
  const t=book().active
  if(!t)return null
  const copy=JSON.parse(JSON.stringify(t)),now=Date.now()
  // A planned early stop is distinct from leaving questions unanswered.
  if(copy.adaptive&&now<copy.deadline&&!E.select(copy,bank(),history(),now))copy.limit=copy.ids.length
  const result=E.finish(copy,bank(),now)
  const data=synced()
  try{
   if(data[t.id]){
    if(JSON.stringify(data[t.id].results)!==JSON.stringify(result.results))return warn()
    copy.end=data[t.id].at
   }else falaStorage.setItem(F,JSON.stringify({...data,[t.id]:result}))
  }catch{return warn()}
  if(store({active:undefined,['past-'+t.id]:copy}))return t.id
  return null
 }
 function submit(timeout=false){
  if(!book().active)return
  if(!timeout&&!confirm('¿Entregar ahora? Las respuestas quedarán cerradas.'))return
  const id=finalize()
  if(id)detail(id)
 }
 function results(){
  const all=history()
  page('Resultados',button('Competencias y prioridades','analytics()','cta')+(all.length?all.map(h=>button(date(h.at)+' · '+E.modes[h.mode]+' · '+h.results.filter(p=>p[1]==='ok').length+' coincidencias de '+h.results.length,'detail("'+h.id+'")','row')).join(''):'<p>Sin intentos. Prueba un diagnóstico breve.</p>'))
 }
 function detail(id){
  const h=history().find(r=>r.id===id),past=book()['past-'+id]
  if(!h)return results()
  const n=h.results.filter(([,r])=>['ok','miss'].includes(r)).length
  page('Revisión','<article><small>'+date(h.at)+' · '+E.modes[h.mode]+'</small><h2>'+(n?h.results.filter(p=>p[1]==='ok').length+' / '+n+' respuestas verificables':'Sin respuestas verificables')+'</h2><p>'+ (h.results.length-n)+' sin calificar. No es una equivalencia MCER.</p>'+button('Ver recomendaciones','analytics()','cta')+button('Informe','report(0,"'+id+'")')+'</article>'+
   h.results.map(([k,r])=>{
    const q=bank().get(k);if(!q)return '<p>Contenido de otra revisión</p>'
    const x=past?.answers[k]
    return '<details><summary>'+status[r]+' · '+safe(q.prompt)+'</summary><p>'+safe(q.context)+'</p>'+
     (x!=null?'<p>Tu respuesta · '+safe(q.options.length?[x].flat().map(i=>q.options[i]??'—').join(', '):x)+'</p>':'')+
     '<p>Modelo · '+safe(expected(q))+'</p><p>'+safe(q.why)+'</p>'+button('Practicar','retry("'+k+'")')+button('Guardar expresión','editWord("","'+k+'")')+'</details>'
   }).join(''))
 }
 function retry(k){start(0,0,bank().get(k).skill,[k])}
 // Extension factories receive only the view and storage operations they use.
 let alarm
 function watch(){
  if(typeof window.setTimeout!=='function')return
  window.clearTimeout(alarm)
  const t=book().active
  if(!t)return
  const delay=t.deadline-Date.now()
  if(delay>0){alarm=window.setTimeout(watch,delay);return}
  if(by('acTimer'))submit(true)
  else if(finalize()&&by('resumeExam')){
   by('resumeExam').textContent='Evaluación cerrada · Ver resultados'
   by('resumeExam').onclick=results
  }
 }
 const api={showFeedback,watch,home,back,setup,start,mark,jump,next,resume,answer,pairs,multi,listen,submit,results,detail,retry,leave,validBook,validSummary,history,bank,finalize}
 const shared={E,C,by,safe,button,options,choose,date,uuid,book,history,bank,store,page,minutes,expected,start,retry,api,
  timer:fn=>{clearInterval(interval);interval=setInterval(fn,1000)},writing:val=>{writingClock=val}}
 const validateExtra=(k,v)=>api.validateExtra?.(k,v)===true
 api.connect=f=>Object.assign(api,f(shared))
 return api
})()

// Fictional interview prompts. No diagnosis or clinical instructions.
AcademicContent.clinical=`admissao|Admisión|Bia|cadastro|registro|Vim fazer meu cadastro.|Confirmar el nombre preferido|Como prefere ser chamada?|Pode me chamar de Bia.|A personagem prefere ser chamada de Bia.
historia|Anamnesis|Leo|início|inicio|Isso começou na semana passada.|Precisar desde cuándo|Lembra em que dia começou?|Foi na quinta de manhã.|Leo situa o início na quinta de manhã.
pessoal|Antecedentes personales|Marta|internação|hospitalización|Já fiquei neste hospital antes.|Preguntar por el año|Em que ano foi a internação?|Acho que foi em dois mil e vinte.|Marta não tem certeza do ano.
familia|Antecedentes familiares|Rui|parentesco|parentesco|Alguém da minha família passou por isso.|Identificar el parentesco|Qual era o parentesco de vocês?|Era meu irmão mais velho.|Rui mencionou o irmão mais velho.
sintomas|Síntomas|Vera|cansaço|cansancio|Tenho sentido muito cansaço.|Preguntar en qué momento|Em que momento percebe o cansaço?|Mais no fim da tarde.|Vera percebe mais cansaço no fim da tarde.
dor|Dolor|Ivo|ombro|hombro|Sinto uma dor no ombro.|Precisar el lado|Em qual ombro sente dor?|No esquerdo, só aqui.|Ivo refere dor no ombro esquerdo.
exame|Exploración física|Ana|dúvida|duda|Não entendi a explicação do exame.|Identificar la duda|Que parte da explicação ficou confusa?|Não entendi quando vai começar.|Ana pergunta pelo início do exame.
urgencia|Emergencias|João|chegada|llegada|Cheguei há pouco com uma amiga.|Precisar la hora aproximada|Lembra a hora aproximada da chegada?|Por volta das nove.|João estima que chegou por volta das nove.
interna|Medicina interna|Isa|relato|relato|Anotei tudo num caderno.|Pedir consentimiento para leer|Posso ler suas anotações?|Pode, mas só a primeira página.|Isa autorizou a leitura da primeira página.
cirurgia|Cirugía|Téo|acompanhante|acompañante|Minha irmã veio comigo.|Confirmar si desea compañía|Quer que ela participe da conversa?|Sim, se for possível.|Téo gostaria da presença da irmã.
pediatria|Pediatría|Luz|responsável|persona responsable|Sou a responsável pela criança.|Precisar quién observó el hecho|Quem percebeu a mudança primeiro?|Foi a professora.|A responsável atribui a observação à professora.
gineco|Ginecología|Clara|privacidade|privacidad|Prefiro falar em particular.|Confirmar la preferencia|Prefere conversar sem acompanhante?|Sim, obrigada.|Clara prefere conversar em particular.
obstetricia|Obstetricia|Dora|consulta|consulta|Trouxe o cartão das consultas.|Pedir permiso para revisar fechas|Posso conferir as datas no cartão?|Claro, estão no verso.|Dora indicou o verso do cartão.
psiquiatria|Psiquiatría|Tom|pausa|pausa|Preciso de um minuto.|Ofrecer una pausa|Prefere fazer uma pausa agora?|Sim, depois posso continuar.|Tom pediu uma pausa na conversa.
trauma|Traumatología|Davi|queda|caída|Eu caí ontem.|Preguntar por el lugar|Onde aconteceu a queda?|Na entrada de casa.|Davi relata uma queda na entrada de casa.
posto|Atención primaria|Nina|unidade|centro|Marcaram minha consulta em outra unidade.|Preguntar por el nombre del centro|Qual é o nome da unidade?|Só lembro que fica no centro.|Nina não confirmou o nome da unidade.
contato|Comunicación con familiares|Caio|recado|mensaje|Tenho um recado para a equipe.|Solicitar el mensaje|Que recado gostaria de deixar?|Peço que confirmem o horário da visita.|Caio pede confirmação do horário de visita.
equipe|Comunicación profesional|Lia|plantão|guardia|A equipe anterior deixou um registro.|Verificar autoría|Quem fez o registro?|O nome não consta aqui.|A autoria do registro não foi identificada.
alta|Alta hospitalaria|Rosa|documento|documento|Recebi um envelope na saída.|Confirmar la entrega|Quem entregou o envelope?|A pessoa da recepção.|Rosa recebeu o envelope na recepção.
passe|Presentación de pacientes|Gui|fonte|fuente|Ouvi duas versões do relato.|Distinguir fuentes|De quem veio a primeira versão?|Do acompanhante, segundo a ficha.|A ficha atribui a primeira versão ao acompanhante.`.split('\n').map(s=>s.split('|'))
// One reformulation per context, in the same order as the fictional encounters.
AcademicContent.rephrasing=[
 'Como posso chamar você?', 'Em que dia começou?', 'Em que ano você ficou no hospital?',
 'Quem era essa pessoa da sua família?', 'Quando sente mais cansaço?', 'Qual ombro dói?',
 'O que não ficou claro na explicação?', 'A que horas chegou, mais ou menos?', 'Posso ver o que você anotou?',
 'Você gostaria que sua irmã participasse?', 'Quem notou a mudança primeiro?', 'Quer conversar a sós?',
 'Posso verificar as datas no cartão?', 'Quer fazer uma pausa?', 'Onde você caiu?',
 'Como se chama a unidade?', 'Qual é o recado para a equipe?', 'Quem escreveu o registro?',
 'Quem lhe deu o envelope?', 'Quem contou a primeira versão?'
]

// Additional fictional interviews, independent language review pending.
for(const [id,area,name,pt,es,intro,goal,question,answer,summary,alternative] of [
 ['cardio','Cardiología','Eva','disparar','acelerarse','Senti o coração disparar.','Preguntar qué estaba haciendo','O que fazia naquele momento?','Estava lendo.','Eva relata que estava lendo quando sentiu o coração disparar.','O que estava fazendo nessa hora?'],
 ['pneumo','Neumología','Beto','madrugada','madrugada','A tosse mudou de horário.','Precisar el horario actual','Quando costuma tossir agora?','De madrugada.','Beto relata tosse de madrugada.','Em que horário a tosse aparece agora?'],
 ['neuro','Neurología','Aline','esquecer','olvidar','Às vezes esqueço uma palavra.','Solicitar un ejemplo','Pode dar um exemplo de palavra?','Ontem esqueci a palavra janela.','Aline relata que ontem esqueceu a palavra janela.','Pode citar uma dessas palavras?'],
 ['derma','Dermatología','Nilo','mancha','mancha','Percebi uma mancha.','Identificar la zona referida','Onde percebeu a mancha?','No braço.','Nilo relata uma mancha no braço, sem especificar o lado.','Em que parte do corpo notou a mancha?'],
 ['gastro','Gastroenterología','Iara','refeição','comida','Anotei os horários das refeições.','Pedir permiso para leer las notas','Posso ler suas anotações?','Claro, estão no celular.','Iara autorizou a leitura dos horários anotados no celular.','Posso ver o que anotou?'],
 ['nefro','Nefrología','Rosa','pasta','carpeta','Trouxe dois relatórios.','Identificar el más reciente','Qual é o mais recente?','O da pasta azul.','Rosa identifica o relatório da pasta azul como o mais recente.','Qual dos dois é mais novo?'],
 ['endocrino','Endocrinología','Vítor','rotina','rutina','Minha rotina mudou no mês passado.','Aclarar el cambio de rutina','O que mudou na sua rotina?','Passei a trabalhar à noite.','Vítor começou a trabalhar à noite no mês passado.','Pode explicar o que mudou no seu dia a dia?']
]){
 AcademicContent.clinical.push([id,area,name,pt,es,intro,goal,question,answer,summary])
 AcademicContent.rephrasing.push(alternative)
}

Academy.connect(({E,C,by,safe,button,choose,date,uuid,book,store,page,minutes,bank,api,timer})=>{
 const reading=(i)=>C.readings[i]
 const titles=['Objetivo','Interlocutor y registro','Organización','Claridad']
 const checks=()=>titles.map((t,j)=>'<label class="acChoice"><input type="checkbox" id="criterion'+j+'"> '+t+'</label>').join('')
 const ratings=()=>titles.map((_,i)=>!!by('criterion'+i)?.checked)
 function grammar(){
  page('Gramática aplicada','<article><p>Elige un tema para practicar y revisar la explicación. Puedes recuperar errores en Repaso.</p>'+
   button('Prueba adaptativa','setup(1,15,2)','cta')+'<button onclick="languageHome()">Conjugación y corrección</button></article>'+
   [...bank().values()].filter(q=>q.id.startsWith('gram-')||q.id.startsWith('transform-')).map(q=>button(q.topic+' · '+q.prompt,'retry("'+q.id+'")','row')).join(''))
 }
 function library(){
  page('Lecturas','<p>Textos originales · situaciones ficticias. Selecciona una palabra para guardarla.</p>'+
   C.readings.map(([,category,name],i)=>button((C.readings[i][9]||1+Math.floor(i/10))+' · '+category+' · '+name,'read('+i+')','row')).join(''))
 }
 function read(i){
  const [slug,category,title,text,,,,,gloss]=reading(i)
  page(title,'<article><small>'+safe(category)+'</small><div lang="pt-BR" id="passage" class="acReading">'+safe(text)+'</div>'+
   button('Solo texto','focusText(this)')+button('Guardar selección','selection()')+
   '<div id="afterRead"><details><summary>Vocabulario</summary>'+safe(gloss)+'</details>'+
   button('Comprensión','retry("read-'+slug+'")','cta')+button('Escribir resumen','write("summary-'+slug+'")')+
   button('Otra lectura','read('+((i+1)%C.readings.length)+')')+'</div></article>')
 }
 function focusText(b){const x=by('afterRead');x.hidden=!x.hidden;b.textContent=x.hidden?'Volver a las actividades':'Solo texto'}
 function selection(){
  const selection=window.getSelection(),word=selection.toString().trim()
  if(!word||word.length>100||!by('passage').contains(selection.anchorNode)||!by('passage').contains(selection.focusNode)){by('acNotice').textContent='Selecciona una palabra o frase del texto.';return}
  api.editWord('','',word)
 }
 function writers(){
  page('Escritura','<p>El texto y las revisiones quedan en este perfil y en el ZIP integral. Utiliza únicamente datos ficticios.</p>'+
   C.writing.map(([slug,title])=>button(title+(book()['draft-'+slug]?' · retomar':''),'write("'+slug+'")','row')).join('')+
   '<h2>Resúmenes pendientes</h2>'+C.readings.filter(([slug])=>book()['draft-summary-'+slug]).map(([slug,,title])=>button(title,'write("summary-'+slug+'")')).join(''))
 }
 const celpeTasks=[
  ['cp1','Aviso público','Convide os moradores para a feira, explicando a mudança do último sábado.','sábado','Moradores, no último sábado o filho de Iara atenderá na feira. Lembrem-se de levar dinheiro.','feira'],
  ['cp2','Mensagem após ouvir','Ouça a apresentação e escreva a um colega identificando os participantes e resumindo o encontro.','ônibus','Oi! Ana e Cláudio conversaram enquanto esperavam o ônibus. Ela mora em Lima e ele é de Recife.'],
  ['cp3','Notícia educativa','Reescreva a notícia para um boletim escolar distinguindo o que foi decidido do que ainda se discute.','horta','A horta de Pedra Clara vai abastecer a cozinha comunitária. A venda de excedentes ainda não foi definida.','horta'],
  ['cp4','Parecer acadêmico','Escreva à comissão de pesquisa avaliando o alcance dos resultados e propondo uma melhoria.','amostra','Prezada comissão, a amostra não representa toda a população. Sugiro incluir estudantes de outros turnos antes de generalizar.','dados']
 ]
 function celpe(){
  const session=book().celpe
  page('Preparação Celpe-Bras','<article><p>FALA es independiente. No es una plataforma oficial ni está acreditada por el Inep. Las prácticas no equivalen al examen ni predicen certificaciones.</p><p>El formato oficial incluye cuatro tareas escritas (3 horas) e interacción oral presencial (20 minutos). Aquí la primera fuente es una lectura en lugar de vídeo y la interacción es guiada. No hay examinador humano.</p>'+
   (session&&session.until>Date.now()?button('Retomar · '+minutes(session.until-Date.now()),'write("cp1")','cta'):
   button('Tanda escrita · 180 min','celpeStart(180)','cta')+button('Versión breve · 30 min','celpeStart(30)'))+
   '<p>El tiempo es conjunto. Los textos permanecen en el cuaderno para revisión. No incluyas datos reales.</p>'+
   celpeTasks.map(([key,title])=>button(title,'write("'+key+'")','row')).join('')+
   '</article><article><h2>Interação oral</h2><p>Apresente-se, depois converse sobre estudos, transporte e vida no bairro. Use personagens fictícios.</p>'+
   button('Preparar presentación','oral(0)')+button('Estudos','scene(5)')+button('Transporte','scene(14)')+button('Bairro','scene(2)')+'</article>')
 }
 function celpeStart(m){if(store({celpe:{until:Date.now()+m*60000}}))write('cp1')}
 function scene(i){Lab.talk(i)}
 let lastInput=0
 function write(key){
  const summary=key.startsWith('summary-'),cp=key.startsWith('cp')
  const spec=summary? [key,'Resumen','Resuma a ideia principal e uma informação de apoio.','','',key.slice(8)]:[...C.writing,...celpeTasks].find(x=>x[0]===key)
  if(!spec)return writers()
  const [,title,goal,term,model,slug]=spec,source=C.readings.find(r=>r[0]===slug)
  const draft=book()['draft-'+key]||{text:'',ms:0},session=cp&&book().celpe
  const revisions=Object.entries(book()).filter(([k,r])=>k.startsWith('revision-')&&r.key===key)
  page(title,'<article><strong id="writingTime" role="timer"></strong><p>'+safe(goal)+'</p>'+
   (source?'<blockquote lang="pt-BR">'+safe(source[3])+'</blockquote>':'')+
   (key==='cp2'?'<button onclick="say(sounds[0])">▶ Ouvir</button>':'')+
   '<p>Contexto → idea principal → cierre. '+(term?'Palabra de apoyo · '+safe(term):'')+'</p>'+
   '<label>Rascunho local · hasta 4000 caracteres<textarea rows="8" maxlength="4000" lang="pt-BR" id="draft" oninput="Academy.changeDraft(\''+key+'\')">'+safe(draft.text)+'</textarea></label><p id="writingCount" role="status"></p>'+
   button('Revisar indicios','inspect("'+key+'")')+'<p id="writingHints"></p>'+
   (model?'<details><summary>Modelo breve posible</summary><p lang="pt-BR">'+safe(model)+'</p></details>':'')+
   '<h2>Autoevaluación</h2>'+checks()+button('Guardar revisión','revision("'+key+'")','cta')+
   (cp?button('Volver a las tareas','celpe()'):'')+'</article><h2>Revisiones · '+revisions.length+'</h2>'+
   revisions.reverse().map(([,r])=>'<details><summary>'+date(r.at)+' · '+r.ratings.filter(Boolean).length+'/4 criterios declarados</summary><p>'+safe(r.text)+'</p></details>').join(''))
  lastInput=0;countDraft(key)
  if(session){
   const tick=()=>{const left=session.until-Date.now();by('writingTime').textContent=left>0?minutes(left):'Tiempo agotado · revisión';by('draft').readOnly=left<=0}
   timer(tick);tick()
  }
 }
 function countDraft(k){
  const d=book()['draft-'+k]
  by('writingCount').textContent=E.writing(by('draft').value).count+' palabras · '+Math.floor((d?.ms||0)/1000)+' s de edición activa estimada'
 }
 function changeDraft(k){
  if(k.startsWith('cp')&&book().celpe?.until<=Date.now())return
  const now=Date.now(),key='draft-'+k
  const delta=lastInput&&now-lastInput<=15000?Math.max(0,now-lastInput):0
  lastInput=now
  if(store({[key]:{text:by('draft').value,ms:(book()[key]?.ms||0)+delta}}))countDraft(k)
 }
 document.addEventListener('visibilitychange',()=>{lastInput=0})
 function inspect(k){
  const term=[...C.writing,...celpeTasks].find(x=>x[0]===k)?.[3]
  const r=E.writing(by('draft').value,term?[term]:[])
  by('writingHints').textContent=['Indicios locales, sin evaluar el significado.',r.missing.length?'No aparece '+term+'.':'',r.punctuation?'':'Revisa la puntuación final.',r.repeated.length?'Repeticiones: '+r.repeated.join(', '):'','Conectores detectados: '+(r.connectors.join(', ')||'ninguno'),...r.checks.map(x=>'Revisa si corresponde «'+x+'».')].join(' ')
 }
 function revision(key){
  const text=by('draft').value
  if(!text.trim()||text!==book()['draft-'+key]?.text){by('acNotice').textContent='Escribe y guarda el borrador primero.';return}
  const previous=Object.values(book()).some(x=>x?.key===key&&x.text===text)
  if(previous){by('acNotice').textContent='Ya guardaste esta versión.';return}
  if(store({['revision-'+uuid()]:{key,text,at:Date.now(),ratings:ratings()}}))write(key)
 }
 function orals(){
  page('Producción oral','<p>30 segundos para preparar y 90 para responder. Puedes hablar sin grabarte. No se califica la pronunciación.</p>'+
   advancedForms.map((f,i)=>button(f.title,'oral('+i+')','row')).join('')+
   '<button onclick="Lab.home()">Hablar y comparar tomas</button>')
 }
 let oralKey='',oralStart=0
 function oral(i){
  const f=advancedForms[i]
  const past=Object.entries(book()).filter(([k,v])=>k.startsWith('spoken-')&&v.i===i)
  page(f.title,'<article><p>'+safe(f.oral)+'</p><p role="timer" id="oralTimer">Preparación · 30 s</p>'+
   button('Iniciar','beginOral('+i+',this)')+'<p>Usa datos ficticios. Pulsa Grabar solo si deseas conservar audio.</p></article>'+
   recorder+'<article><h2>Autoevaluación</h2>'+checks()+button('Registrar intento','saveOral('+i+')','cta')+
   '<p>Intentos declarados · '+past.length+'</p>'+past.slice(-5).map(([,r])=>'<p>'+date(r.at)+' · '+r.ratings.filter(Boolean).length+'/4 criterios</p>').join('')+'</article>')
  oralKey='assessment:'+i;oralStart=0;by('rec').disabled=true
 }
 function beginOral(i,b){
  oralStart=Date.now();b.disabled=true
  const tick=()=>{
   const left=120000-(Date.now()-oralStart)
   by('oralTimer').textContent=left<=0?'Tiempo cumplido':left>90000?'Preparación · '+minutes(left-90000):'Respuesta · '+minutes(left)
   if(left<=0&&capture?.state==='recording')capture.stop()
   if(!by('rec').dataset.ready&&left<=90000){by('rec').disabled=false;by('rec').dataset.ready='1'}
   if(left<=0)by('rec').disabled=true
  }
  timer(tick);tick()
 }
 function saveOral(i){
  if(!oralStart||Date.now()-oralStart<31000){by('acNotice').textContent='Completa la preparación y responde antes de valorar.';return}
  if(store({['spoken-'+uuid()]:{i,ratings:ratings(),at:Date.now()}}))oral(i)
 }
 function med(){
  page('FALA Med · Entrevista','<article><p>Personajes ficticios. Solo comunicación lingüística. No introduzcas datos reales. Esta práctica no sustituye la supervisión clínica.</p>'+
   choose('medContext','Contexto y especialidad',C.clinical.map(x=>x[1]))+choose('medLevel','Apoyo',['Con modelos','Menos pistas'])+choose('medObjective','Objetivo',['Formular preguntas','Confirmar la comprensión','Presentar al equipo'])+choose('medMinutes','Tiempo',['3 min','5 min','10 min'],1)+
   button('Entrevistar','interview()','cta')+button('Presentar el caso','handoff(+document.getElementById("medContext").value)')+
   button('Fichas','cards(6)')+button('Lectura · Dos fuentes','read('+C.readings.findIndex(r=>r[0]==='relato')+')')+button('Escritura · Dos fuentes','write("fontes")')+'</article>'+button('Evaluación médica','setup(3,15,7)')+button('Escribir al equipo','write("clinica")')+button('Comprensión auditiva','audioMed()')+
   '<button onclick="Lab.scenes(true)">28 conversaciones clínicas</button><button onclick="go(9)">Estaciones del curso</button>')
 }
 function handoff(i){
  if(!Number.isInteger(i)||!C.clinical[i])return med()
  const [slug,title,who,pt,es,intro,,question,answer,summary]=C.clinical[i]
  page('Presentación oral','<article id="handoff"><small>'+safe(title)+'</small><p>Solo personajes ficticios. Presenta a la persona, identifica la fuente y distingue los datos ausentes. No añadas diagnósticos ni antecedentes inventados.</p>'+
   '<h2>'+safe(who)+'</h2><blockquote lang="pt-BR">'+safe(intro)+'<br>'+safe(question)+'<br>'+safe(answer)+'</blockquote>'+
   '<p>'+safe(pt)+' · '+safe(es)+'</p><details><summary>Modelo de síntesis</summary><p lang="pt-BR">'+safe(summary)+'</p></details></article>'+
   recorder+'<article><fieldset><legend>Autoevaluación de esta práctica</legend>'+checks()+'</fieldset><p>Compara tu grabación con el modelo. Las marcas son temporales.</p>'+
   button('FALA Med','med()')+'</article>')
  oralKey='handoff:'+slug
 }
 let visit
 function interview(){
  const i=+by('medContext').value
  visit={i,objective:+by('medObjective').value,until:Date.now()+[3,5,10][+by('medMinutes').value]*60000,level:+by('medLevel').value,asked:false,heard:false}
  visitPage()
 }
 function visitPage(){
  const [slug,title,who,pt,es,intro,goal,question,answer,summary]=C.clinical[visit.i]
  page(title,'<article><strong role="timer" id="visitClock"></strong><h2>'+safe(who)+' · ficticio</h2><blockquote lang="pt-BR">'+safe(visit.asked?answer:intro)+'</blockquote>'+
   (visit.level?'':'<p>'+safe(pt)+' · '+safe(es)+'</p>')+
   '<p>'+safe(visit.asked?'Confirma lo escuchado y prepara un pase oral.':goal)+'</p>'+
   (visit.asked?'<p>'+safe(['Revisa si lograste obtener el dato solicitado.','Reformula en tus palabras y solicita confirmación.','Indica quién aportó el dato y qué permanece incierto.'][visit.objective])+'</p>'+button('Pode repetir, por favor?','visitRepeat()')+button('Resumir al equipo','visitSummary()','cta'):
    '<label>Pergunta em português<input id="visitQuestion" maxlength="250"></label>'+button('Comprobar formulación','checkVisit()')+button('Pedir aclaración','visitHint()')+button(visit.level?'Confirmar mi pregunta oral':question,'visitAsk()','cta'))+
   '<p role="status" id="visitHint"></p></article>'+recorder)
  oralKey='clinical:'+slug
  const tick=()=>{
   const delta=visit.until-Date.now()
   by('visitClock').textContent=delta<=0?'Tiempo cumplido':minutes(delta)
   if(delta<=0){if(capture?.state==='recording')capture.stop();by('rec').disabled=true}
  }
  timer(tick);tick()
 }
 function checkVisit(){
  const options=[C.clinical[visit.i][7],C.rephrasing[visit.i]]
  if(options.some(t=>E.norm(t)===E.norm(by('visitQuestion').value)))visitAsk()
  else by('visitHint').textContent='Variante no evaluada. Puedes reformular o consultar una de las dos preguntas modelo.'
 }
 function visitHint(){visit.heard=true;by('visitHint').textContent='Modelos · '+C.clinical[visit.i][7]+' / '+C.rephrasing[visit.i]}
 function visitRepeat(){visit.heard=true;say(C.clinical[visit.i][8],.9)}
 function visitAsk(){visit.asked=true;visitPage()}
 function visitSummary(){
  const [,title,,,,,,question,answer,summary]=C.clinical[visit.i]
  page(title,'<article><p>Compara tu formulación oral con este intercambio.</p><blockquote>'+safe(question)+' '+safe(answer)+'</blockquote><p>'+safe(summary)+'</p><p>Comprueba cortesía, fuente, secuencia y precisión. No se evalúa el diagnóstico.</p>'+checks()+button('Registrar autoevaluación','visitDone()','cta')+'</article>')
 }
 function visitDone(){if(store({['visit-'+uuid()]:{i:visit.i,at:Date.now(),ratings:ratings(),hint:visit.heard}}))med()}
 function audioMed(){Lab.dialogue(4)}
 function voiceGroup(){return by('handoff')||by('oralTimer')||by('visitClock')?oralKey:null}
 return {handoff,checkVisit,grammar,library,read,focusText,selection,writers,write,changeDraft,revision,inspect,celpe,celpeStart,scene,orals,oral,beginOral,saveOral,med,interview,visitHint,visitAsk,visitRepeat,visitSummary,visitDone,audioMed,voiceGroup}
})

Academy.connect(({E,C,by,safe,button,choose,uuid,book,store,page,bank,expected,api})=>{
 const text=(s,n=160)=>typeof s==='string'&&s.length<=n
 const num=(n,max=8640000000000000)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 const isWord=k=>/^term-[a-f0-9]{32}$/.test(k)
 const validCard=c=>c&&num(c.step,7)&&num(c.due)&&num(c.lapses)&&num(c.tries)&&num(c.last)&&num(c.confidence,2)&&['oral','texto','mixto'].includes(c.mode)
 function validWord(x){
  return x&&Array.isArray(x.fields)&&x.fields.length===5&&x.fields.every(s=>text(s))&&x.fields.slice(0,2).every(s=>s.trim())&&typeof x.fav==='boolean'&&(!x.card||validCard(x.card))
 }
 const slug=s=>text(s,80)&&/^[a-z0-9-]+$/.test(s)
 function validateExtra(k,v){
  if(isWord(k))return validWord(v)
  if(k==='celpe')return v&&num(v.until)
  if(k==='prefs')return v&&num(v.goal,6)&&num(v.duration,6)&&typeof v.motivate==='boolean'&&num(v.defer)&&num(v.week,7)&&v.week>0
  if(/^draft-[a-z0-9-]+$/.test(k))return v&&text(v.text,4000)&&num(v.ms)
  if(/^issued-[a-z0-9-]+$/.test(k))return v&&/^[0-9a-f]{32}$/.test(v.id)&&num(v.at)
  if(!/^(revision|spoken|visit)-[a-f0-9]{32}$/.test(k)||!v||!num(v.at)||!Array.isArray(v.ratings)||v.ratings.length!==4||!v.ratings.every(x=>typeof x==='boolean'))return false
  if(k.startsWith('revision-'))return slug(v.key)&&text(v.text,4000)
  return num(v.i,k.startsWith('visit-')?C.clinical.length-1:11)
 }
 const entries=()=>Object.entries(book()).filter(([k])=>isWord(k))
 const signature=w=>JSON.stringify(w.fields.slice(0,2).map(x=>x.normalize('NFC').toLowerCase().trim().replace(/\s+/g,' ')))
 function classification(x){
  const c=x.card
  return !c?'Nueva':!c.confidence?'Olvidada':c.step>=5?'Dominada':c.step>=3?'En consolidación':'En aprendizaje'
 }
 function words(){
  const old=Object.entries(JSON.parse(falaStorage.getItem('falaSpeaking1')||'{}')).filter(([k])=>k.startsWith('word-'))
  page('Mi vocabulario','<article><p>Entradas privadas de este perfil. Incluidas en el ZIP, fuera de Drive. Usa ejemplos ficticios.</p>'+
   button('Fichas','cards(8)')+button('Añadir palabra','editWord()','cta')+button('Repasar pendientes','reviewWords()')+button('Exportar JSON','exportWords()')+
   '<label>Importar JSON sin sustituir entradas<input type="file" accept=".json" onchange="Academy.importWords(this.files[0])"></label>'+
   '<label>Buscar<input type="search" id="wordSearch" oninput="Academy.filterWords()"></label><label>Filtrar<select id="wordFilter" onchange="Academy.filterWords()">'+
   ['Todas','Favoritas','Nueva','En aprendizaje','En consolidación','Dominada','Olvidada','Médico','Errores frecuentes'].map(x=>'<option>'+x+'</option>').join('')+'</select></label></article><div id="wordList"></div>'+
   (old.length?'<details><summary>Vocabulario anterior sincronizable · '+old.length+'</summary><p>Se conserva el original. Puedes copiar una entrada al cuaderno privado.</p>'+old.map(([k,v])=>button(v[0],'legacy("'+k+'")')).join('')+'</details>':''))
  filterWords()
 }
 function legacy(k){
  const fields=JSON.parse(falaStorage.getItem('falaSpeaking1'))[k]
  editWord('','',fields[0]);fields.forEach((v,i)=>by('field'+i).value=v)
 }
 function filterWords(){
  const q=SpeechLab.fold(by('wordSearch').value),filter=by('wordFilter').value||'Todas'
  const visible=entries().filter(([,x])=>SpeechLab.fold(x.fields.join(' ')).includes(q)&&
   (filter==='Todas'||filter===classification(x)||filter==='Favoritas'&&x.fav||filter==='Médico'&&/medic|clinic|saude|salud/.test(SpeechLab.fold(x.fields[3]))||filter==='Errores frecuentes'&&x.card?.lapses>=2))
  by('wordList').innerHTML=visible.map(([k,x])=>'<article><small>'+classification(x)+' · '+safe(x.fields[3])+'</small><h2 lang="pt-BR">'+safe(x.fields[0])+'</h2><p>'+safe(x.fields[1])+'</p><p>'+safe(x.fields[2])+'</p><p>'+safe(x.fields[4])+'</p>'+
   button(x.fav?'★ Quitar':'☆ Favorito','favorite("'+k+'")')+button(sounds.includes(x.fields[0])?'▶ Original':'▶ Síntesis local si existe','speakWord("'+k+'")')+button('Editar','editWord("'+k+'")')+button('Eliminar','dropWord("'+k+'")')+'</article>').join('')||'<p>Sin entradas para mostrar.</p>'
 }
 function favorite(k){const w=book()[k];if(store({[k]:{...w,fav:!w.fav}}))filterWords()}
 function speakWord(k){say(book()[k].fields[0])}
 function dropWord(k){if(confirm('¿Eliminar esta palabra y su historial de repaso local?')&&store({[k]:undefined}))words()}
 function editWord(k='',qid='',word=''){
  const q=bank().get(qid),values=book()[k]?.fields||[word||(q?expected(q):''),'',q?.prompt||'',q?.topic||'','']
  page('Entrada personal','<article>'+['Português','Español','Ejemplo','Categoría','Nota privada'].map((label,i)=>'<label>'+label+'<input maxlength="160" id="field'+i+'" value="'+safe(values[i].slice(0,160))+'"></label>').join('')+button('Guardar','saveWord("'+k+'")','cta')+button('Volver','words()')+'</article>')
 }
 function saveWord(k){
  const w={...book()[k],fields:Array.from({length:5},(_,i)=>by('field'+i).value.trim()),fav:book()[k]?.fav||false}
  if(!validWord(w)||entries().some(([id,x])=>id!==k&&signature(x)===signature(w))){by('acNotice').textContent='Completa palabra y traducción sin repetir el mismo significado.';return}
  if(store({[k||'term-'+uuid()]:w}))words()
 }
 function mergeWords(file){
  if(file?.schema!==1||file.kind!=='fala-vocabulary'||!Array.isArray(file.words)||file.words.length>1000||!file.words.every(validWord))throw Error('Formato no válido')
  const seen=new Set(entries().map(([,x])=>signature(x))),patch={}
  for(const w of file.words){
   if(seen.has(signature(w)))continue
   seen.add(signature(w));patch['term-'+uuid()]={fields:w.fields,fav:w.fav,...(w.card?{card:w.card}:{})}
  }
  return patch
 }
 async function importWords(file){
  if(!file)return
  const notice=by('acNotice')
  try{
   if(file.size>3000000)throw Error()
   const patch=mergeWords(JSON.parse(await file.text()))
   if(!notice.isConnected)return
   if(!Object.keys(patch).length){notice.textContent='Sin entradas nuevas.';return}
   if(store(patch))words()
  }catch{notice.textContent='Archivo no válido. No se modificó el vocabulario.'}
 }
 async function exportWords(){
  const name='FALA-vocabulario.json',text=JSON.stringify({kind:'fala-vocabulary',schema:1,words:entries().map(([,x])=>x)})
  try{
   if(window.FALA_NATIVE)return await window.FALA_NATIVE.save(name,text)
   const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  }catch{by('acNotice').textContent='No se pudo completar la exportación.'}
 }
 const dueWords=()=>entries().filter(([,w])=>!w.card||w.card.due<=Date.now()).sort((a,b)=>(a[1].card?.due||0)-(b[1].card?.due||0))
 function reviewWords(){
  const due=dueWords()
  if(!due.length)return page('Vocabulario','<p>No hay repasos pendientes.</p>'+button('Mi vocabulario','words()'))
  const [k,w]=due[0]
  page('Vocabulario','<article><small>'+due.length+' pendientes</small><h2>'+safe(w.fields[1])+'</h2><p>Recuerda la expresión en portugués.</p><details><summary>Ver respuesta</summary><h3>'+safe(w.fields[0])+'</h3><p>'+safe(w.fields[2])+'</p>'+
   button('Escuchar','speakWord("'+k+'")')+['Olvidé','Con esfuerzo','Con confianza'].map((v,i)=>button(v,'rateWord("'+k+'",'+i+')')).join('')+'</details></article>')
 }
 function rateWord(k,g){
  const w=book()[k],now=Date.now()
  if(!w||w.card?.due>now)return
  if(store({[k]:{...w,card:E.review(w.card,g,now,'mixto')}}))reviewWords()
 }
 function reviewHome(){
  const weak=api.history().flatMap(h=>h.results).filter(([k,r])=>bank().has(k)&&r==='miss')
  page('Repasar','<article>'+button('Fichas','cards()')+button('Mi vocabulario · '+dueWords().length,'reviewWords()','cta')+button('Gramática','setup(0,10,2)')+button('Portugués médico','setup(0,10,7)')+button('Mixto','setup(0,10)')+
   ['oral','auditivo','escrito','favoritos'].map(m=>'<button onclick="Lab.reviewSet(\''+m+'\')">'+m+'</button>').join('')+'<p id="labEmpty"></p></article><h2>Errores anteriores</h2>'+
   ([...new Set(weak.map(([k])=>k))].slice(0,20).map(k=>button(bank().get(k).prompt,'retry("'+k+'")','row')).join('')||'Sin errores registrados.'))
 }
 return {validateExtra,words,legacy,filterWords,favorite,speakWord,dropWord,editWord,saveWord,mergeWords,importWords,exportWords,dueWords,reviewWords,rateWord,reviewHome}
})

// A queue is ephemeral. Course phrases use memory. Private entries use term cards.
Academy.connect(({E,C,api,book,store,bank,expected,page,choose,button,by,safe,uuid})=>{
 const modes=['Português → Español','Español → Português','Audio → Português','Português → Audio','Frases','Gramática','Portugués médico','Errores pendientes','Mi vocabulario']
 const courseQueue=()=>queue()
 const limits=[5,10,20]
 const scope=()=>window.FALA_PERSONAL?.profileId?.()
 const label=s=>safe(Immerse.label(s,true))
 let session=null
 function cards(mode=0){
  session=null
  page('Fichas','<article>'+choose('cardMode',Immerse.label('Modalidad'),modes.map(x=>Immerse.label(x,true)),mode)+
   choose('cardLimit',Immerse.label('Cantidad'),limits)+choose('cardSkill',Immerse.label('Competencia para errores'),['Todas',...E.skills].map(x=>Immerse.label(x)))+
   '<p>'+label('El audio y las frases usan el repaso del curso. Las palabras calificadas se guardan en tu vocabulario privado.')+'</p>'+
   button('Empezar','startCards()','cta')+button('Repaso rápido','startCards(8,5)')+button('Mi vocabulario','words()')+'</article>')
 }
 const keyOf=fields=>JSON.stringify(fields.slice(0,2).map(x=>x.normalize('NFC').toLowerCase().trim().replace(/\s+/g,' ')))
 function startCards(mode=+by('cardMode').value,limit=limits[+by('cardLimit').value],skill=Number(by('cardSkill')?.value||0)-1){
  if(!modes[mode]||!limits.includes(limit))return
  const existing=new Map(Object.entries(book()).filter(([k])=>k.startsWith('term-')).map(([k,w])=>[keyOf(w.fields),[k,w]]))
  const seen=new Set(),queue=[]
  if(mode===5||mode===7){
   const ids=mode===5?[...bank().values()].filter(q=>q.skill===2&&!E.open.includes(q.type)).map(q=>q.id):
    api.evidence().priorities.filter(e=>e.question&&(skill<0||skill===e.skill)).map(e=>e.question)
   for(const id of ids){
    const q=bank().get(id)
    if(q&&!seen.has(id)){queue.push({q});seen.add(id)}
   }
  }else if([2,3,4].includes(mode)){
   for(const index of courseQueue()){
    const [es,pt]=deck[index]
    if(mode!==4&&!sounds.includes(pt))continue
    queue.push({index,w:{fields:[pt,es]},snapshot:JSON.stringify(memory[index])})
   }
  }else{
   const pairs=mode===8?api.dueWords().map(([,w])=>w.fields):mode===6?C.clinical.map(x=>[x[3],x[4]]):words
   for(const [pt,es] of pairs){
    if(!pt||!es||pt.length>160||es.length>160)continue
    const fields=[pt,es,'',modes[mode],''],key=keyOf(fields)
    const [id,w]=existing.get(key)||[]
    if(seen.has(key)||w?.card?.due>Date.now())continue
    seen.add(key)
    queue.push({id,w:w||{fields,fav:false},key})
   }
   queue.sort((a,b)=>(a.w.card?.due??Infinity)-(b.w.card?.due??Infinity))
  }
  session={mode,scope:scope(),queue:queue.slice(0,limit),pos:0}
  show()
 }
 function current(){
  return session&&session.scope===scope()?session.queue[session.pos]:null
 }
 function show(){
  const c=current()
  if(!c)return page('Fichas','<article><p role="status">'+label(session?.pos?'Sesión terminada':'No hay fichas pendientes')+'</p>'+button('Fichas','cards()')+button('Plan del día','plan()')+'</article>')
  const {mode,pos,queue}=session,q=c.q
  const [pt,es]=c.w?.fields||[]
  const audio=button('Escuchar','cardAudio()')
  const front=q?safe(q.context)+'<p>'+safe(q.prompt)+'</p>'+(q.audio>=0?audio:'')+safe(q.options.join(' · ')):mode===2?audio:safe(mode===1?es:pt)
  const back=q?safe(expected(q))+'<p>'+safe(q.why)+'</p>':(mode===3?audio:'')+safe([1,2].includes(mode)?pt:es)
  page('Fichas','<article class="studyCard"><small>'+label(modes[mode])+' · '+(pos+1)+' / '+queue.length+'</small><div class="cardPrompt">'+front+'</div>'+
   '<details><summary>'+label('Ver respuesta')+'</summary><div>'+back+'</div>'+
   (q?button('Practicar','retry("'+q.id+'")'):['Olvidé','Con esfuerzo','Con confianza'].map((x,i)=>button(x,'cardRate('+i+','+pos+')')).join(''))+
   '</details>'+button('Siguiente','cardRate(-1,'+pos+')')+button('Volver','cards('+mode+')')+'</article>')
 }
 function cardAudio(){
  const c=current()
  if(c?.q&&c.q.audio>=0)say(sounds[c.q.audio])
  else if(c?.w&&[2,3].includes(session.mode))say(c.w.fields[0])
 }
 function cardRate(g,pos){
  const c=current()
  if(!c||pos!==session.pos||![-1,0,1,2].includes(g))return
  if(g!==-1){
   if(!c.w)return
   if(Number.isInteger(c.index)){
    const k=c.index
    if(JSON.stringify(memory[k])!==c.snapshot||!courseQueue().includes(k))return cards(session.mode)
    const next=rateAdaptive(k,g)
    try{
     const previous=JSON.parse(falaStorage.getItem('falaMemory1')||'{}')
     if(JSON.stringify(previous)!==JSON.stringify(memory))throw Error('Conflicto')
     falaStorage.setItem('falaMemory1',JSON.stringify({...memory,[k]:next}))
    }catch{
     by('acNotice').textContent='No se guardó el repaso. Revisa el espacio y vuelve a abrir el perfil.'
     return
    }
    memory[k]=next
    session.pos++
    return show()
   }
   const now=Date.now(),data=book()
   const stale=c.id?JSON.stringify(data[c.id])!==JSON.stringify(c.w):
    Object.entries(data).some(([k,v])=>k.startsWith('term-')&&keyOf(v.fields)===c.key)
   if(stale||c.w.card?.due>now)return cards(session.mode)
   if(!store({[c.id||'term-'+uuid()]:{...c.w,card:E.review(c.w.card,g,now,'mixto')}}))return
  }
  session.pos++
  show()
 }
 return {cards,startCards,cardRate,cardAudio}
})

// Pure projection. Source IDs are scoped to the current profile and never synced here.
const AdaptiveV5=(()=>{
 function project(names,events,now,days=0){
  const unique=new Map()
  for(const e of events){
   if(!e.id||!Number.isFinite(e.at)||e.at<=0||e.at>now||days&&now-e.at>days*86400000||!names[e.skill])continue
   if(!unique.has(e.id)||unique.get(e.id).at<e.at)unique.set(e.id,e)
  }
  const skills=names.map(name=>({name,n:0,hits:0,last:0,topics:new Map(),errors:new Map(),items:new Set(),nextReview:null,self:0,heuristic:0,trend:null,recent:[],older:[]}))
  const latest=new Map()
  for(const e of unique.values()){
   const s=skills[e.skill],t=s.topics.get(e.topic)||{hits:0,n:0,last:0,self:0,heuristic:0}
   s.topics.set(e.topic,t)
   if(Number.isFinite(e.due)&&e.due>0)s.nextReview=Math.min(s.nextReview??Infinity,e.due)
   s.last=Math.max(s.last,e.at)
   t.last=Math.max(t.last,e.at)
   if(e.measure==='objective'&&typeof e.ok==='boolean'){
    for(const a of [s,t]){a.n++;a.hits+=Number(e.ok)}
    s.items.add(e.item)
    ;(now-e.at<=7*86400000?s.recent:s.older).push(Number(e.ok))
    const k=JSON.stringify([e.skill,e.item])
    const previous=latest.get(k)
    if(!previous||previous.at<e.at)latest.set(k,e)
   }else{
    const kind=e.measure==='self'?'self':'heuristic'
    s[kind]++;t[kind]++
   }
  }
  for(const e of latest.values())if(!e.ok){
   const errors=skills[e.skill].errors
   errors.set(e.topic,1+(errors.get(e.topic)||0))
  }
  for(const s of skills){
   const mean=a=>a.reduce((x,y)=>x+y,0)/a.length
   if(s.recent.length>=3&&s.older.length>=3&&s.items.size>=3)s.trend=Math.round(100*(mean(s.recent)-mean(s.older)))
   s.confidence=s.items.size<3?'insuficiente':s.items.size<10?'limitada':'amplia'
   s.score=s.items.size>=3?Math.round(100*s.hits/s.n):null
  }
  const priorities=[...latest.values()].filter(e=>!e.ok)
  const count=e=>skills[e.skill].errors.get(e.topic)
  priorities.sort((a,b)=>count(b)-count(a)||b.at-a.at)
  return {skills,priorities,events:[...unique.values()]}
 }
 return {project}
})()

// Adapter for the historical Portuguese course. No private text enters the projection.
function portugueseEvidence({rows,assessments,tests,lab,notebook,bank,courseCards={}}){
 const events=[]
 function add(id,at,skill,topic,item,ok,measure='objective',extra={}){
  if(skill==null||skill<0)return
  events.push({id,at,skill,topic,item,ok,measure,source:id.split(':')[0],mode:topic,confidence:measure==='objective'?'verificable':'sin estimación',difficulty:null,version:null,...extra})
 }
 for(const r of rows)for(const [key,a] of Object.entries(r.answers)){
  const skill=[0,1,3,2,4,5,8,6,7][practiceSkill(r.b,key)]
  const ok=a.firstOk??(a.n===1?a.ok:null)
  const item='course:'+r.i+':'+r.b+':'+key
  add('curso:'+r.id+':'+key,r.updated,skill,titles[r.i],item,ok,
   typeof ok==='boolean'&&!r.hintUsed?'objective':'heuristic',{session:r.i,mode:r.mode})
 }
 for(const h of assessments)for(const [id,result] of h.results){
  const q=bank.get(id)
  if(!q||!['ok','miss','self'].includes(result))continue
  add('evaluación:'+h.id+':'+id,h.at,q.skill,q.topic,id,result==='self'?null:result==='ok',
   result==='self'?'self':'objective',{question:id,mode:h.mode,difficulty:q.level,version:q.version})
 }
 for(const t of tests){
  if(t.ratings){
   if(t.ratings.some(x=>x===1||x===0))add('oral:'+t.at,t.at,5,'Rúbrica oral','oral',null,'self')
   continue
  }
  t.questions.forEach((q,i)=>{
   if(!Number.isInteger(t.answers[i]))return
   const topic=t.clinical?'Estación clínica':t.questions===diagnosticQuestions?'Diagnóstico':'Control'
   const item=topic+':'+JSON.stringify(q)
   add('control:'+t.at+':'+item,t.at,t.clinical?7:q[0],topic,item,t.answers[i]===q[4])
  })
 }
 for(const e of lab){
  const ear=['diálogo','dictado','hueco','selección'].includes(e.kind)
  const skill=ear?0:({'gramática':2,orden:4,clínico:7,cotidiano:6,sombra:8,voz:8})[e.kind]??5
  const objective=(ear&&e.plays>0||[2,4].includes(skill))&&!e.hint&&e.attempt===1&&[0,1].includes(e.score)
  add('lab:'+e.eventId,e.at,skill,e.kind,e.kind+':'+e.item,objective?!!e.score:null,objective?'objective':'heuristic')
 }
 for(const [key,c] of Object.entries(courseCards)){
  if(c?.last)add('memoria:'+key,c.last,3,'Repaso del curso','memory:'+key,null,'self',{due:c.due})
 }
 for(const [k,v] of Object.entries(notebook)){
  const prefix=k.split('-')[0],skill={revision:4,spoken:5,visit:7}[prefix]
  if(Number.isInteger(skill))add('rúbrica:'+k,v.at,skill,{revision:'Escritura',spoken:'Producción oral',visit:'Entrevista'}[prefix],k,null,'self')
  if(prefix==='term'&&v.card)add('repaso:'+k,v.card.last,3,'Fichas personales',k,null,'self',{due:v.card.due})
 }
 return events
}

Academy.connect(({E,C,by,safe,button,choose,date,uuid,book,store,page,bank,history,api})=>{
 const durations=[5,10,15,20,30,45,60],goals=['Cotidiano','Conversación','Viajes','Universidad','Portugués médico','Preparação Celpe-Bras','Repaso general']
 const destinations=['library()','scene(0)','read(3)','write("email")','med()','celpe()','reviewHome()']
 const prefs=()=>book().prefs||{goal:0,duration:Math.max(0,durations.indexOf(profile.minutes)),defer:0,week:profile.goal||5,motivate:false}
 function records(days,now){
  const unique=new Map()
  for(const row of analytics.records)if(!unique.has(row.id)||unique.get(row.id).updated<row.updated)unique.set(row.id,row)
  return [...unique.values()].filter(r=>r.updated<=now&&(!days||now-r.updated<=days*86400000))
 }
 function evidence(days=0,now=Date.now()){
  const assessments=history().filter(h=>h.at<=now&&(!days||now-h.at<=days*86400000))
  const rows=records(days,now),lab=Lab.events(days,now),notebook=book()
  const events=portugueseEvidence({rows,lab,assessments,notebook,courseCards:memory,tests:assessmentEvidence(),bank:assessments.length?bank():null})
  const {skills,priorities,events:observed}=AdaptiveV5.project([...E.skills,'Pronunciación guiada'],events,now,days)
  const privateRows=Object.entries(notebook).filter(([,r])=>r?.at<=now&&(!days||now-r.at<=days*86400000))
  const count=prefix=>privateRows.filter(([k])=>k.startsWith(prefix)).length
  const times=[...observed.map(e=>e.at),...rows.map(r=>r.updated),...assessments.map(h=>h.at),...lab.map(e=>e.at),...privateRows.filter(([k])=>/^(revision|spoken|visit)-/.test(k)).map(([,x])=>x.at)]
  const activeDays=new Set(times.map(t=>new Date(t).toDateString())).size
  return {version:5,priorities,skills,assessments,activeDays,ms:rows.reduce((n,r)=>n+r.ms,0),blocks:rows.filter(r=>r.done).length,
   writing:count('revision-'),oral:count('spoken-'),clinical:count('visit-'),takes:lab.filter(e=>e.kind==='grabación').length,
   conversations:lab.filter(e=>e.done).length,completed:titles.filter((_,i)=>done(i)).length}
 }
 function recommendation(d){
  const pending=book().active
  if(pending)return ['Retoma la evaluación pendiente','resume()']
  const target=d.priorities[0]
  if(target){
   const {skill,topic,question,session}=target
   const why=topic+' · '+d.skills[skill].errors.get(topic)+' errores pendientes'
   if(question)return [why,'retry("'+question+'")']
   if(Number.isInteger(session))return [why,'returnCourse('+session+')']
   return [why,'setup(0,5,'+skill+')']
  }
  if(api.dueWords().length)return ['Vocabulario pendiente · '+api.dueWords().length,'reviewWords()']
  if(queue().some(k=>memory[k]))return ['Repasos del curso vencidos','courseReview()']
  const gap=d.skills.find((r,i)=>[0,1,2,3,7].includes(i)&&!r.n)
  if(gap)return [gap.name+' · faltan muestras','setup(3,5,'+d.skills.indexOf(gap)+')']
  return ['Siguiente objetivo · '+goals[prefs().goal],destinations[prefs().goal]]
 }
 function weekPlan(p,now=new Date()){
  const offset=p.defer>now.getTime()?1:0
  const count=Math.min(p.week,7-offset)
  const study=new Set(Array.from({length:count},(_,i)=>offset+Math.floor(i*(7-offset)/count)))
  return Array.from({length:7},(_,i)=>{
   const day=new Date(now)
   day.setDate(day.getDate()+i)
   return {day:day.toLocaleDateString('es-PE',{weekday:'short',day:'numeric',month:'short'}),
    minutes:study.has(i)?durations[p.duration]:0}
  })
 }
 function weeklyView(p,why,action){
  const days=weekPlan(p)
  return '<details><summary>Próximos siete días · '+days.reduce((n,d)=>n+d.minutes,0)+' min propuestos</summary><ol>'+
   days.map((d,i)=>'<li>'+safe(d.day)+' · '+(d.minutes?d.minutes+' min · '+(i%2?goals[p.goal]:button(why,action)):'Descanso')+'</li>').join('')+
   '</ol><p>Propuesta móvil desde hoy. Descansar no resta progreso.</p></details>'
 }
 function plan(){
  const p=prefs(),d=evidence(7),m=durations[p.duration],due=queue().filter(k=>memory[k]).length
  const [why,action]=recommendation(evidence(30)),rest=p.defer>Date.now()
  const next=profile.last>=0&&!done(profile.last)?profile.last:titles.findIndex((_,i)=>!done(i))
  const review=m>=15?5:0,core=m>=10?Math.max(5,Math.floor((m-review)/10)*5):0
  page('Plan del día','<article><small>'+goals[p.goal]+' · '+m+' min</small><h2>'+d.activeDays+' días activos en los últimos 7 · meta '+p.week+'</h2>'+
   (rest?'<p>Descanso programado. Puedes estudiar cuando quieras.</p>':'<p>Distribución sugerida</p>'+
    button((m-review-core)+' min · '+why,action,'row')+
    (core&&next<0?button(core+' min · Curso completo · Repasar','reviewHome()','row'):core?'<button class="row" onclick="go(1,'+Math.max(0,next)+')">'+core+' min · Continuar el curso</button>':'')+
    (review?button('5 min · '+goals[p.goal],destinations[p.goal],'row'):''))+
   button('Fichas','cards()')+button('Repasos vencidos · '+due+' del curso · '+api.dueWords().length+' personales','reviewHome()')+
   button(rest?'Reanudar hoy':'Reprogramar para mañana','defer()')+'</article><article>'+
   weeklyView(p,why,action)+choose('dailyTime','Disponibilidad',durations.map(x=>x+' min'),p.duration)+choose('dailyGoal','Objetivo',goals,p.goal)+
   choose('weekly','Días por semana',['1','2','3','4','5','6','7'],p.week-1)+
   '<label><input id="motiv" type="checkbox" '+(p.motivate?'checked':'')+'> Mostrar logros internos</label>'+
   button('Aplicar plan','savePlan()','cta')+'</article>'+(p.motivate?achievements():''))
 }
 function defer(){
  const d=new Date();d.setHours(24,0,0,0)
  if(store({prefs:{...prefs(),defer:prefs().defer>Date.now()?0:d.getTime()}}))plan()
 }
 function savePlan(){
  if(store({prefs:{...prefs(),duration:+by('dailyTime').value,goal:+by('dailyGoal').value,week:1+Number(by('weekly').value),motivate:by('motiv').checked}}))plan()
 }
 function achievements(){
  const d=evidence(),reviews=Object.values(memory).reduce((n,x)=>n+(x.reviews||0),0)
  const items=[[d.completed,'Primera sesión'],[d.conversations,'Primera conversación'],[d.assessments.some(h=>h.complete&&h.mode===1),'Primer examen completo'],[d.writing,'Primera revisión escrita'],[d.clinical,'Primera entrevista'],[d.activeDays>=5,'Cinco días activos'],[reviews>=10,'Diez repasos']]
  return '<article><h2>Logros opcionales</h2><p>'+ (items.filter(([ok])=>ok).map(([,s])=>s).join(' · ')||'Aún no has registrado hitos.')+'</p></article>'
 }
 const stats=d=>d.activeDays+' días con actividad · '+d.blocks+' bloques cerrados · '+Math.floor(d.ms/60000)+' min medidos en bloques · '+d.assessments.length+' entregas · '+d.takes+' grabaciones · '+d.writing+' revisiones escritas · '+d.oral+' intentos orales declarados · '+d.clinical+' entrevistas declaradas'
 const line=r=>r.name+' · '+(r.score===null||r.confidence==='insuficiente'?'Sin estimación objetiva suficiente':r.score+' % de aciertos')+' · '+r.n+' respuestas verificables · confianza '+r.confidence+(r.trend!==null?' · cambio de aciertos en 7 días frente al período anterior '+r.trend+' puntos':'')+(r.last?' · última práctica '+date(r.last):'')+(r.nextReview?' · repaso programado '+date(r.nextReview):'')
 function topicView(r,i){
  if(!r.topics.size)return ''
  return '<details><summary>Temas evaluados y práctica · '+safe(r.name)+'</summary><ul>'+
   [...r.topics].map(([topic,t])=>'<li>'+safe(topic)+' · '+t.hits+' aciertos de '+t.n+' respuestas verificables · '+t.self+' autodeclaradas · '+t.heuristic+' observaciones indirectas · '+date(t.last)+'</li>').join('')+
   '</ul>'+(i===8?'<button onclick="Lab.home()">Hablar</button>':button('Practicar · '+r.name,'setup(0,5,'+i+')'))+'</details>'
 }
 function homePriority(){
  const d=evidence(30)
  if(!d.priorities.length&&!book().active)return ''
  const [why,action]=recommendation(d)
  return button(why,action,'row')
 }
 function analyticsView(days=30){
  const d=evidence(days),[why,action]=recommendation(d)
  page('Competencias y actividad',[7,30,90,0].map(x=>button(x?x+' días':'Todo','analytics('+x+')')).join('')+
   '<article><p>'+stats(d)+'</p><p>Curso completo · '+d.completed+'/156 sesiones. Privadas pendientes · '+api.dueWords().length+'</p>'+button(why,action,'row')+'</article>'+
   '<article><h2>Perfil interno</h2>'+d.skills.map((r,i)=>'<p>'+safe(line(r))+'</p>'+(r.score!==null&&r.confidence!=='insuficiente'?'<progress aria-label="'+r.name+'" max="100" value="'+r.score+'"></progress>':'')+topicView(r,i)).join('')+
   '<p>La confianza indica variedad de ítems. Las autoevaluaciones y observaciones indirectas no cuentan como aciertos. No se califica la fonética.</p></article>'+
   button('Plan personal','plan()')+button('Informes y constancias','reports()')+'<button onclick="Lab.stats()">Evolución oral</button>')
 }
 function profileName(){return window.FALA_PERSONAL?.profileName?.()||'Perfil local'}
 function printable(title,body){
  page(title,'<article class="sheet">'+safe(body)+'</article><button class="cta" onclick="window.print()">Imprimir o guardar PDF</button>'+button('Descargar texto','download()'))
 }
 function download(){
  const blob=new Blob([document.querySelector('#academy .sheet').textContent],{type:'text/plain;charset=utf-8'})
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='FALA-informe.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
 function report(days=30,id='',skill=-1){
  const d=evidence(days),h=d.assessments.find(r=>r.id===id),rows=d.skills.filter((_,i)=>skill===-1||i===skill)
  const strengths=rows.filter(r=>r.score>=75&&r.confidence!=='insuficiente')
  const focus=rows.filter(r=>r.confidence!=='insuficiente'&&r.score!=null&&r.score<65)
  const text=['FALA Personal · Informe interno 2.0.0 · '+profileName(),date(Date.now())+' · '+(days?'últimos '+days+' días':'historial completo'),
   'Progreso global · '+d.completed+' / 156 sesiones',stats(d),'',...rows.map(line),'',
   'Fortalezas estimadas · '+(strengths.map(r=>r.name).join(', ')||'Faltan muestras'),
   'Reforzar · '+(focus.map(r=>r.name).join(', ')||'Sin prioridad concluyente'),
   'Recomendación general · '+recommendation(d)[0]]
  if(h)text.push('',E.modes[h.mode]+' · '+date(h.at),...h.results.map(([k,r])=>(bank().get(k)?.prompt||k)+' — '+({ok:'coincide',miss:'revisar',unknown:'sin evaluar',blank:'en blanco',self:'autoevaluación'})[r]))
  printable('Informe académico',text.join('\n'))
 }
 const disclaimer='Constancia interna de aprendizaje emitida por FALA Personal. No equivale a una certificación oficial de competencia lingüística ni a una acreditación académica externa'
 function eligible(){
  const out=[]
  for(let i=0;i<26;i++)if(Array.from({length:6},(_,j)=>i*6+j).every(done))out.push(['module-'+i,'Módulo '+(i+1)+' · seis sesiones finalizadas'])
  if(titles.length===156&&titles.every((_,i)=>done(i)))out.push(['course','Curso de 156 sesiones finalizado'])
  if(evidence(7).activeDays>=prefs().week)out.push(['goal','Objetivo de actividad · '+prefs().week+' días en siete'])
  for(const h of history()){
   if(!h.complete||![1,2].includes(h.mode)||h.results.length<5||!h.results.every(([,r])=>['ok','miss'].includes(r)))continue
   out.push(['exam-'+h.id,'Participación en evaluación interna · '+date(h.at)])
   if(h.skill===7&&h.results.every(([id])=>bank().get(id)?.skill===7))out.push(['med-'+h.id,'Evaluación de portugués médico completada · '+date(h.at)])
  }
  return out
 }
 function issue(k){
  const found=eligible().find(([key])=>key===k)
  if(!found){by('acNotice').textContent='Requisitos pendientes.';return}
  const key='issued-'+k
  const v=book()[key]||{at:Date.now(),id:uuid()}
  if(!book()[key]&&!store({[key]:v}))return
  const list=records(0,v.at).filter(r=>k!=='course'&&k.startsWith('module-')?Math.floor(r.i/6)===+k.slice(7):true)
  const secs=Math.floor(list.reduce((n,r)=>n+r.ms,0)/1000)
  printable('Constancia interna',['FALA Personal · v2.0.0',profileName(),found[1],date(v.at),'Identificador local · '+v.id,
   'Tiempo activo medido en bloques '+(k.startsWith('module-')?'del módulo':'del curso hasta la emisión')+' · '+Math.floor(secs/3600)+' h '+Math.floor(secs%3600/60)+' min '+secs%60+' s',
   'El tiempo de examen no se atribuye como horas de curso. Identificador sin verificación pública.',disclaimer].join('\n\n'))
 }
 const sections=['Curso','Evaluaciones y diagnósticos','Lecturas evaluadas','Escritura','Práctica oral','Entrevistas ficticias','Constancias emitidas']
 function portfolio(){
  page('Portafolio académico','<article><p>Solo se incluyen las categorías que marques. La vista previa no contiene tu nombre, textos libres, notas, transcripciones ni grabaciones.</p>'+
   '<fieldset><legend>Historial del perfil activo</legend>'+sections.map((name,i)=>'<label class="row"><input type="checkbox" id="portfolio'+i+'"> '+safe(name)+'</label>').join('')+
   '</fieldset>'+button('Vista previa','portfolioPreview()','cta')+'</article>')
 }
 function portfolioPreview(){
  const selected=sections.map((_,i)=>!!by('portfolio'+i)?.checked)
  if(!selected.some(Boolean)){
   by('acNotice').textContent='Selecciona al menos una categoría.'
   return
  }
  const d=evidence(),privateBook=book()
  const rows=['FALA Personal 2.0.0 · Portafolio interno',date(Date.now())]
  sections.forEach((name,i)=>{
   if(!selected[i])return
   rows.push('',name)
   const start=rows.length
   if(i===0)rows.push(d.completed+' de 156 sesiones completas')
   if(i===1)for(const h of d.assessments){
    const objective=h.results.filter(([,r])=>r==='ok'||r==='miss')
    rows.push(date(h.at)+' · '+E.modes[h.mode]+' · '+(objective.length?
     objective.filter(([,r])=>r==='ok').length+' aciertos de '+objective.length+' respuestas verificables':'Sin respuestas verificables'))
   }
   if(i===2)for(const h of d.assessments)for(const [key,r] of h.results){
    if(!key.startsWith('read-')||!['ok','miss'].includes(r))continue
    const item=bank().get(key)
    if(item)rows.push(date(h.at)+' · '+item.title+' · '+(r==='ok'?'Acierto':'Revisar'))
   }
   if(i===3)rows.push(d.writing+' revisiones guardadas')
   if(i===4)rows.push(d.oral+' intentos declarados · '+d.takes+' grabaciones registradas')
   if(i===5)rows.push(d.clinical+' entrevistas declaradas')
   if(i===6)for(const [key,item] of Object.entries(privateBook)){
    if(key.startsWith('issued-'))rows.push(date(item.at)+' · '+key.slice(7)+' · '+item.id)
   }
   if(rows.length===start)rows.push('Sin registros')
  })
  printable('Portafolio académico',rows.join('\n'))
 }
 function reports(){
  const available=eligible()
  page('Informes y constancias','<article>'+button('Portafolio académico','portfolio()','row')+button('Semanal','report(7)')+button('Mensual · 30 días','report(30)')+button('Integral','report(0)')+
   choose('reportSkill','Competencia',E.skills)+button('Generar','report(0,"",+document.getElementById("reportSkill").value)')+button('Portugués médico','report(0,"",7)')+button('Por evaluación','results()')+
   '<p>Usa la opción de impresión del navegador para guardar como PDF cuando esté disponible.</p></article><article><h2>Constancias internas</h2><p>'+disclaimer+'</p><p>Completa seis sesiones de un módulo, las 156 del curso, la meta semanal o un examen de al menos cinco respuestas verificables. La constancia médica exige un examen específico. No se exige ni acredita una nota de aprobación.</p>'+
   (available.map(([key,label])=>button(label,'issue("'+key+'")','row')).join('')||'<p>Sin requisitos cumplidos todavía.</p>')+'</article>')
 }
 return {homePriority,courseReview:()=>go(4),returnCourse:i=>go(1,i),portfolio,portfolioPreview,prefs,weekPlan,plan,savePlan,defer,achievements,analytics:analyticsView,evidence,report,reports,issue,eligible,download}
})

Academy.connect(({page,safe,button})=>{
 const label=x=>safe(Immerse.label(x,true))
 function catalog(){
  const c=Courses.current
  const lastDay=Object.keys(profile.days||{}).filter(k=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&profile.days[k]).sort().pop()
  const completed=titles.filter((_,i)=>done(i)).length
  const next=profile.last>=0&&profile.last<titles.length&&!done(profile.last)?profile.last:titles.findIndex((_,i)=>!done(i))
  page('Mis cursos',button('Biblioteca e importar cursos','localCourses()','cta')+'<article class="courseSummary"><small>'+label('Instalado · activo')+' · '+safe(c.version)+'</small>'+
   '<h2 lang="'+safe(c.target)+'">'+safe(c.name)+'</h2><p>'+safe(c.description)+'</p>'+
   '<label>'+label('Sesiones completadas')+' · '+completed+' / '+c.duration+
   '<progress max="'+c.duration+'" value="'+completed+'"></progress></label>'+
   '<p>'+safe(c.target)+' · '+safe(c.level)+'</p>'+
   '<p>'+label('Última actividad registrada')+' · '+(lastDay||label('Sin actividad registrada'))+'</p>'+
   '<p>'+label('Requisitos')+' · '+(c.requires.length?safe(c.requires.join(', ')):label('Sin cursos previos'))+'</p>'+
   (next<0?button('Repasar','reviewHome()','cta'):button('Continuar','returnCourse('+next+')','cta'))+
   button('Plan del día','plan()')+button('Diagnóstico','setup(3,5)')+button('Competencias y actividad','analytics()')+
   '<details><summary>'+label('Información del curso')+'</summary><p>'+safe(c.courseId)+' · '+safe(c.instruction)+' → '+safe(c.target)+'</p>'+
   '<p>'+c.skills.length+' · '+label('Competencias')+'</p></details></article>')
 }
 return {catalog,localCourses:()=>CourseRoom.open()}
})

// V6 translates stable course skill IDs into the existing V5 evidence projection.
const AdaptiveV6=(()=>{
 const day=86400000
 function report(data,state,now=Date.now()){
  const keys=data.competencies.map(s=>s.id)
  const events=state.events.map(e=>({...e,skill:keys.indexOf(e.skill)}))
  return AdaptiveV5.project(data.competencies.map(s=>s.name),events,now)
 }
 function attempt(state,q,option,id,at,ms=0){
  if(state.events.some(e=>e.id===id))return
  if(!Number.isInteger(option)||!Object.hasOwn(q.options,option))throw Error('Respuesta inválida')
  state.events.push({id,at,ms,skill:q.skill,item:q.id,topic:q.skill,measure:'objective',ok:option===q.answer})
 }
 function review(state,word,known,id,at){
  if(state.events.some(e=>e.id===id))return
  let card=state.cards.find(c=>c.id===word.id)
  if(!card){card={id:word.id,level:0};state.cards.push(card)}
  card.level=known?Math.min(6,card.level+1):0
  card.due=at+(known?day*2**(card.level-1):600000)
  state.events.push({id,at,item:word.id,measure:'self',known,due:card.due})
 }
 function agenda(rows,minutes,weekday){
  return rows.filter(x=>x.state.days.includes(weekday)).sort((a,b)=>b.state.priority-a.state.priority).map(x=>{
   const allocation=Math.min(x.state.goal,minutes)
   minutes-=allocation
   return {...x,allocation}
  })
 }
 // Merge overlapping response intervals, including concurrent tabs.
 function summary(states,now=Date.now()){
  const events=states.flatMap(s=>s.events).filter(e=>e.at<=now)
  let end=0,elapsed=0
  for(const e of events.filter(e=>e.ms).sort((a,b)=>a.at-b.at)){
   elapsed+=Math.max(0,e.at-Math.max(end,e.at-e.ms))
   end=e.at
  }
  const calendar=new Map()
  const date=new Date(now)
  for(const e of events){
   const key=new Date(e.at).toDateString()
   calendar.set(key,(calendar.get(key)||0)+1)
  }
  const week=[]
  let streak=0
  for(let i=0;i<7||i===streak;i++){
   const n=calendar.get(date.toDateString())||0
   if(i===streak&&n)streak++
   if(i<7)week.unshift(n)
   date.setDate(date.getDate()-1)
  }
  return {elapsed,week,streak,count:events.length}
 }
 return {summary,report,attempt,review,agenda}
})()

// Deterministic course-level policy. No account identifiers or cloud transport.
const Education=(()=>{
 const day=86400000
 const kinds=['Diagnóstico','Parcial','Final','Simulacro']
 function recommend(data,s,minutes=s.goal,now=Date.now()){
  const latest=new Map(),attempts=new Map(),errors=new Map()
  for(const e of AdaptiveV6.report(data,s,now).events){
   if(e.measure!=='objective')continue
   const old=latest.get(e.item)
   if(!old||old.at<e.at)latest.set(e.item,e)
   if(!e.ok)errors.set(e.item,(errors.get(e.item)||0)+1)
   attempts.set(e.item,(attempts.get(e.item)||0)+1)
  }
  const ranked=data.assessments.map(q=>{
   const last=latest.get(q.id),age=last?(now-last.at)/day:0
   const misses=errors.get(q.id)||0
   const difficulty=misses>=2?'Error recurrente':misses?'Error previo':''
   const interval=misses>=2?2:misses?4:7
   const reason=!last?'Sin evidencia':!last.ok?'Último intento incorrecto':age>=interval?'Repaso tras '+interval+' días':'Consolidación'
   const priority=!last?3:!last.ok?5:age>=interval?2:1
   return {q,reason:difficulty&&last.ok?reason+' · '+difficulty:reason,priority,misses,age,n:attempts.get(q.id)||0}
  }).sort((a,b)=>b.priority-a.priority||b.misses-a.misses||b.age-a.age||a.n-b.n||a.q.id.localeCompare(b.q.id))
  const seen=new Set(),first=[],later=[]
  for(const row of ranked){
   if(seen.has(row.q.skill))later.push(row)
   else{first.push(row);seen.add(row.q.skill)}
  }
  return first.concat(later).slice(0,Math.max(1,Math.floor(Math.min(minutes,s.goal)/2)))
 }
 function begin(data,s,kind,minutes,now){
  if(s.exam||!kinds.includes(kind)||!Number.isInteger(minutes)||minutes<1||minutes>180)throw Error('Revisa tiempo o examen pendiente')
  const all=data.assessments
  const list=kind===kinds[0]?Array.from(new Map(all.map(q=>[q.skill,q])).values()):
   kind===kinds[1]?all.filter(q=>data.sessions[0].activities.includes(q.id)):all
  s.exam={kind,end:now+minutes*60000,remaining:0,ids:list.map(q=>q.id),answers:[]}
 }
 function answer(s,q,choice,uid,now){
  const e=s.exam
  if(!e||now>=e.end||q.id!==e.ids[e.answers.length])throw Error('Examen vencido o modificado. Vuelve a abrirlo.')
  AdaptiveV6.attempt(s,q,choice,uid,now)
  e.answers.push(choice)
 }
 function pause(s,now){
  const e=s.exam
  if(!e||e.kind!=='Simulacro')throw Error('No se puede pausar')
  if(e.remaining){e.end=now+e.remaining;e.remaining=0}
  else if(e.end>now){e.remaining=e.end-now;e.end=0}
 }
 function finish(s,questions,now){
  const e=s.exam
  if(!e||e.remaining||(e.answers.length<e.ids.length&&now<e.end))throw Error('Examen todavía en curso')
  const hits=e.ids.filter((id,i)=>questions.get(id).answer===e.answers[i]).length
  ;(s.exams??=[]).push({at:now,kind:e.kind,total:e.ids.length,hits})
  delete s.exam
  return hits
 }
 function validate(s,data,exact){
  const tasks=new Map(data.assessments.map(q=>[q.id,q]))
  const num=n=>Number.isSafeInteger(n)&&n>=0&&n<8640000000000000
  if(Object.hasOwn(s,'challenge')&&(!num(s.challenge)||s.challenge>30))throw Error('Reto inválido')
  const e=s.exam
  if(Object.hasOwn(s,'exam')&&(!exact(e,['kind','ids','answers','end','remaining'])||!kinds.includes(e.kind)||
   !num(e.end)||!num(e.remaining)||e.remaining>10800000||!!e.remaining===!!e.end||e.remaining&&e.kind!=='Simulacro'||
   !Array.isArray(e.ids)||!e.ids.length||new Set(e.ids).size!==e.ids.length||!e.ids.every(k=>tasks.has(k))||
   !Array.isArray(e.answers)||e.answers.length>e.ids.length||!e.answers.every((n,i)=>num(n)&&n<tasks.get(e.ids[i]).options.length)))throw Error('Examen no válido')
  if(Object.hasOwn(s,'exams')&&(!Array.isArray(s.exams)||!s.exams.every(r=>exact(r,['at','kind','hits','total'])&&kinds.includes(r.kind)&&num(r.at)&&num(r.total)&&r.total>0&&num(r.hits)&&r.hits<=r.total)))throw Error('Resultados no válidos')
  if(Object.hasOwn(s,'notes')&&(!Array.isArray(s.notes)||!s.notes.every(r=>exact(r,['at','item','text','tag'])&&num(r.at)&&tasks.has(r.item)&&typeof r.text==='string'&&r.text.length<=4000&&typeof r.tag==='string'&&r.tag.length<=80)))throw Error('Nota no válida')
 }
 function download(name,value){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}))
  a.download=name+'.json';document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 function studentReport(data,s,days,now=Date.now()){
  if(!Number.isInteger(days)||days<1||days>365)throw Error('El periodo debe ser de 1 a 365 días')
  const from=now-day*days
  const events=AdaptiveV6.report(data,s,now).events.filter(e=>e.at>=from&&e.measure==='objective')
  const items=events.map(e=>({activity:e.item,skill:data.competencies[e.skill].id,correct:e.ok,day:new Date(e.at).toISOString().slice(0,10)}))
  return {schema:'fala-results-1',course:data.manifest.courseId,version:data.manifest.version,
   from:new Date(from).toISOString().slice(0,10),to:new Date(now).toISOString().slice(0,10),items}
 }
 function motivation(s,now=Date.now()){
  const daily=new Map(),items=new Set(),mistakes=new Set(),recovered=new Set(),ids=new Set()
  const key=at=>new Date(at).toDateString()
  for(const e of s.events.filter(e=>e.at<=now).sort((a,b)=>a.at-b.at)){
   if(ids.has(e.id))continue
   ids.add(e.id)
   const d=key(e.at)
   if(!daily.has(d))daily.set(d,new Set())
   daily.get(d).add(e.item)
   items.add(e.item)
   if(e.ok===false)mistakes.add(e.item)
   if(e.ok&&mistakes.has(e.item))recovered.add(e.item)
  }
  let run=0
  const date=new Date(now)
  for(let n=0;n<=7*(daily.size+1)&&s.days.length;n++){
   if(s.days.includes(date.getDay())){
    if(daily.has(key(date)))run++
    else if(n>0)break
   }
   date.setDate(date.getDate()-1)
  }
  const points=items.size+3*new Set(s.completed).size+recovered.size
  const achievements=[]
  if(daily.size>=3)achievements.push('Tres días de práctica')
  if(s.completed.length)achievements.push('Primera sesión')
  if(recovered.size)achievements.push('Corrección de errores')
  if(s.cards?.length)achievements.push('Primer repaso')
  if(s.drafts?.some(d=>d.text.trim()))achievements.push('Escritura')
  const goal=s.challenge||0
  return {points,level:1+Math.floor(points/20),run,achievements,
   challenge:goal&&s.days.includes(new Date(now).getDay())?{done:daily.get(key(now))?.size||0,goal}:null}
 }
 function grade(q,response){
  return Assessment.grade(q.type==='order'?{...q,type:'match'}:q,response)
 }
 return {grade,motivation,studentReport,recommend,kinds,begin,answer,pause,finish,validate,download}
})()

// The modal owns all course navigation. Legacy Portuguese screens stay inert underneath.
const CourseRoom=(()=>{
 const pt=Courses.current.courseId
 let db,profileId,dialog,body,audioURL,busy=false,clock=null
 function measure(){
  const begin=Date.now()
  const cancel=()=>{if(document.hidden)clock=null}
  document.addEventListener('visibilitychange',cancel)
  clock=()=>Math.max(0,Math.min(300000,Date.now()-begin))
  return ()=>{document.removeEventListener('visibilitychange',cancel);clock=null}
 }
 let stopClock=null
 function storage(){
  const p=window.FALA_PERSONAL.profileId()
  if(p!==profileId){profileId=p;db=CourseRuntime.database(p)}
  return db
 }
 function element(parent,tag,text){
  const e=document.createElement(tag)
  if(text!=null)e.textContent=text
  parent.append(e)
  return e
 }
 function problem(e){
  if(dialog?.open)dialog.querySelector('[role=alert]').textContent=e.message
  else alert(e.message)
 }
 async function action(fn){
  if(busy)return
  busy=true
  try{await fn()}catch(e){problem(e)}finally{busy=false}
 }
 function button(parent,text,fn){
  const e=element(parent,'button',text)
  e.type='button';e.onclick=()=>action(fn)
  return e
 }
 function field(parent,title,value,type='text'){
  const label=element(parent,'label',title)
  const input=element(label,'input')
  input.type=type;input.value=value
  return input
 }
 function select(parent,title,values){
  const label=element(parent,'label',title)
  const list=element(label,'select')
  for(const v of values)element(list,'option',v)
  return list
 }
 let recording=null,utterance=null
 function clearSound(){
  recording?.stop(true)
  if(utterance){window.speechSynthesis.cancel();utterance=null}
  window.FALA_VOICE?.clearPlayers?.()
  stopClock?.();stopClock=null
  SpeechLab.cancel()
  dialog?.querySelector('audio')?.pause()
  if(audioURL){URL.revokeObjectURL(audioURL);audioURL=null}
 }
 function screen(title){
  clearSound()
  if(!dialog){
   dialog=element(document.body,'dialog')
   dialog.id='courseRoom';dialog.setAttribute('aria-labelledby','roomTitle')
   dialog.oncancel=e=>{e.preventDefault();action(library)}
  }
  dialog.replaceChildren()
  const top=element(dialog,'header')
  element(top,'strong','FALA · Mis cursos')
  button(top,'Biblioteca',library)
  button(top,'Portugués',portuguese)
  button(top,'Agenda y progreso',agenda)
  const h=element(dialog,'h1',title)
  h.id='roomTitle';h.tabIndex=-1
  element(dialog,'p').setAttribute('role','alert')
  body=element(dialog,'div')
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0;h.focus()
 }
 async function portuguese(){
  await storage().select(pt)
  clearSound();dialog.close();go()
 }
 async function library(){
  const idx=await storage().list()
  screen('Biblioteca de cursos')
  const picker=field(body,'Instalar o actualizar desde este dispositivo','','file')
  picker.accept='.fala'
  picker.onchange=()=>action(async()=>{
   const file=picker.files[0]
   if(!file)return
   picker.value=''
   await db.install(file,(d,hash)=>confirm([d.manifest.name,d.manifest.courseId+' · '+d.manifest.version,
    d.manifest.description,...d.licenses.map(x=>x.notice),'SHA-256 '+hash,
    'Instala solo archivos de procedencia conocida. La integridad no acredita su autoría. ¿Continuar?'].join('\n')))
   await library()
  })
  element(body,'p','Solo archivos locales .fala. Archivar conserva el paquete y tu progreso. No hay descargas remotas.')
  button(body,'Buscar en todo el perfil',search)
  button(body,'Almacenamiento y diagnóstico',()=>diagnostics(idx))
  const entries=[{manifest:Courses.current,completed:titles.filter((_,i)=>done(i)).length,
   date:Object.keys(profile.days||{}).filter(k=>profile.days[k]).sort().pop()},...idx.courses]
  const filters=element(body,'div')
  filters.className='roomFilters'
  const query=field(filters,'Buscar','','search')
  const filter=(label,key)=>select(filters,label,['Todos',...new Set(entries.map(x=>x.manifest[key]))])
  const language=filter('Idioma','target'),category=filter('Categoría','category')
  const status=select(filters,'Estado',['Todos','Instalados','Archivados'])
  const results=element(body,'div')
  function draw(){
   results.replaceChildren()
   for(const row of entries){
    const m=row.manifest,id=m.courseId
    if(!m.name.toLowerCase().includes(query.value.trim().toLowerCase())||
     language.selectedIndex&&language.value!==m.target||category.selectedIndex&&category.value!==m.category||
     status.selectedIndex&&(status.selectedIndex===2)!==!!row.archived)continue
    const card=element(results,'article')
    element(card,'small',(idx.active===id?'Activo':row.archived?'Archivado':'Instalado')+' · '+m.target+' · '+m.level+' · '+m.version)
    element(card,'h2',m.name)
    element(card,'p',m.description)
    element(card,'p',(row.completed||0)+' / '+m.duration+' sesiones · Última actividad '+(row.date||(row.last?new Date(row.last).toLocaleDateString():'sin registro')))
    if(id===pt){button(card,'Volver al portugués',portuguese);continue}
    const history=element(card,'details')
    element(history,'summary','Información e historial')
    element(history,'p',id+' · '+m.instruction+' → '+m.target+' · '+m.category+' · '+m.skills.join(', '))
    for(const notice of row.licenses||[])element(history,'p',notice.notice)
    for(const x of row.history){
     element(history,'p',[x.version,new Date(x.at).toLocaleDateString(),x.removed?'Retirada':x.bytes?x.bytes+' bytes':'Tamaño no registrado',x.notes,x.hash].filter(Boolean).join(' · '))
     if(!x.removed&&x.version!==m.version)button(history,'Retirar copia anterior '+x.version,async()=>{
      if(!confirm('¿Retirar el paquete anterior '+x.version+'? No se podrá recuperar esta copia local. Se conserva el progreso y la versión activa.'))return
      await db.removePrior(id,x.version)
      await library()
     })
    }
    if(row.archived)button(card,'Recuperar',async()=>{await db.recover(id);await library()})
    else{
     button(card,'Continuar',()=>enter(id))
     button(card,'Archivar',async()=>{await db.archive(id);await library()})
    }
   }
   if(!results.children.length)element(results,'p','No hay cursos con esos filtros.')
  }
  for(const input of [query,language,category,status])input.oninput=draw
  draw()
 }
 async function search(){
  const idx=await storage().list()
  screen('Buscar en mis cursos')
  const input=field(body,'Palabras o conceptos','','search')
  const kind=select(body,'Colección',['Todas','Curso','Sesión','Actividad','Vocabulario','Competencia','Lectura','Nota'])
  const include=field(body,'Incluir mis notas privadas','','checkbox')
  element(body,'p','En portugués se consultan el curso y los títulos de sesiones. En los demás cursos se busca también en el material instalado.')
  const panel=element(body,'div')
  const info=element(panel,'p')
  info.setAttribute('role','status')
  const list=element(panel,'div')
  async function find(){
   list.replaceChildren()
   info.textContent='Buscando…'
   const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
   const q=norm(input.value.trim())
   if(!q){info.textContent='Escribe una búsqueda.';return}
   let count=0
   const scope=kind.value
   function hit(m,type,text){
    if(count>=60||scope!=='Todas'&&scope!==type||!norm(text).includes(q))return
    count++
    const card=element(list,'article')
    element(card,'small',m.name+' · '+type)
    element(card,'p',String(text).slice(0,300))
    button(card,'Abrir curso',m.courseId===pt?portuguese:()=>enter(m.courseId))
   }
   hit(Courses.current,'Curso',Courses.current.name)
   for(const title of titles)hit(Courses.current,'Sesión',title)
   for(const row of idx.courses){
    if(row.archived||count>=60)continue
    const m=row.manifest
    hit(m,'Curso',m.name+' '+m.description)
    if(scope==='Curso')continue
    const {data:d}=await db.load(m.courseId)
    const s=await db.progress(m.courseId,m.version)
    for(const x of d.sessions)hit(m,'Sesión',x.title)
    for(const x of d.assessments)hit(m,'Actividad',x.prompt)
    for(const x of d.competencies)hit(m,'Competencia',x.name)
    for(const x of [...d.vocabulary,...s.words])hit(m,'Vocabulario',x.term+' · '+x.meaning)
    for(const x of d.curriculum?.readings||[])hit(m,'Lectura',x.title+' · '+x.body)
    if(include.checked)for(const x of s.notes||[])hit(m,'Nota',x.tag+' · '+x.text)
   }
   info.textContent=count===60?'Primeros 60 resultados':count+' resultados'
  }
  button(body,'Buscar ahora',find)
  input.onkeydown=e=>{if(e.key==='Enter')action(find)}
  input.focus()
 }
 async function diagnostics(idx){
  screen('Almacenamiento y diagnóstico')
  const quota=await navigator.storage?.estimate?.().catch(()=>null)
  const persisted=await navigator.storage?.persisted?.().catch(()=>null)
  const rows=idx.courses.flatMap(r=>r.history.filter(h=>!h.removed).map(h=>({bytes:h.bytes||0,previous:h.version!==r.manifest.version})))
  const total=rows.reduce((n,h)=>n+h.bytes,0)
  const previous=rows.filter(r=>r.previous).reduce((n,h)=>n+h.bytes,0)
  const report={schema:1,version:'3.0.0',platform:window.FALA_NATIVE?'Android':'Web',
   installed:1+idx.courses.filter(r=>!r.archived).length,archived:idx.courses.filter(r=>r.archived).length,
   indexedDB:!!window.indexedDB,serviceWorker:'serviceWorker' in navigator,
   storagePersistent:persisted??null,usageMiB:quota?Math.round(quota.usage/1048576):null,
   quotaMiB:quota?Math.round(quota.quota/1048576):null,packageBytes:total,priorBytes:previous}
  element(body,'p',report.installed+' cursos instalados · '+report.archived+' archivados')
  element(body,'p','Paquetes registrados · '+total+' bytes. Copias anteriores · '+previous+' bytes. Las versiones antiguas sin medición se excluyen.')
  element(body,'p',quota?'Uso estimado del origen compartido · '+report.usageMiB+' de '+report.quotaMiB+' MiB':'Cuota no disponible')
  element(body,'p','La persistencia depende del dispositivo. Guarda un ZIP antes de limpiar el sitio. El diagnóstico no incluye nombres, textos ni credenciales.')
  button(body,'Exportar diagnóstico local',()=>Education.download('FALA-diagnostico',report))
 }
 async function agenda(){
  const idx=await storage().list(),rows=[]
  for(const row of idx.courses.filter(x=>!x.archived)){
   const m=row.manifest
   rows.push({m,state:await db.progress(m.courseId,m.version)})
  }
  screen('Agenda multicurso')
  const ptState=idx.ptPlan||{goal:15,priority:1,days:[]}
  const schedule=[...rows,{m:Courses.current,state:ptState}]
  const minutes=field(body,'Objetivo diario conjunto en minutos',idx.minutes,'number')
  button(body,'Guardar objetivo',async()=>{await db.goal(+minutes.value);await agenda()})
  element(body,'p','Minutos planificados, sin contar tiempo de práctica. Marca días para incluir portugués en el presupuesto. Sus resultados históricos se muestran por separado.')
  function metrics(parent,states){
   const r=AdaptiveV6.summary(states)
   element(parent,'p',r.count+' respuestas y repasos · Racha hasta hoy '+r.streak+' días · '+Math.round(r.elapsed/1000)+' s entre pregunta y respuesta')
   element(parent,'p','Últimos siete días, de más antiguo a hoy · '+r.week.join(' · '))
  }
  element(body,'h2','Actividad de cursos importados')
  metrics(body,rows.map(x=>x.state))
  element(body,'small','El tiempo de respuesta excluye preguntas ocultadas y se limita a cinco minutos por intento. No mide el tiempo de estudio completo.')
  if(rows.length)button(body,'Repaso combinado',()=>combined(rows,0))
  const week=element(body,'details')
  element(week,'summary','Distribución semanal')
  for(const [i,day] of ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'].entries()){
   const items=AdaptiveV6.agenda(schedule,idx.minutes,i).filter(x=>x.allocation)
   element(week,'p',day+' · '+(items.map(x=>x.m.name+' '+x.allocation+' min').join(', ')||'Descanso'))
  }
  const plan=AdaptiveV6.agenda(schedule,idx.minutes,new Date().getDay()).filter(x=>x.allocation)
  if(!plan.length)element(body,'p','Sin sesiones programadas hoy.')
  for(const {m,allocation} of plan)button(body,m.name+' · '+allocation+' min',m.courseId===pt?portuguese:()=>enter(m.courseId))
  for(const {m,state:s} of schedule){
   const a=element(body,'article')
   element(a,'h2',m.name)
   if(m.courseId===pt){
    element(a,'p',titles.filter((_,i)=>done(i)).length+' / '+m.duration+' sesiones históricas')
    button(a,'Continuar portugués',portuguese)
   }else{
   metrics(a,[s])
   const tests=s.events.filter(e=>e.measure==='objective')
   element(a,'p',s.completed.length+' sesiones · '+tests.filter(e=>e.ok).length+' aciertos en '+tests.length+' intentos · '+s.cards.length+' fichas practicadas')
   }
   const goal=field(a,'Minutos por día',s.goal,'number'),priority=field(a,'Prioridad del 1 al 5',s.priority,'number')
   const days=Array.from({length:7},(_,i)=>{
    const c=field(a,['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'][i],'','checkbox')
    c.checked=s.days.includes(i)
    return c
   })
   button(a,'Aplicar plan',async()=>{
    if(!Number.isInteger(+goal.value)||+goal.value<1||+goal.value>480||!Number.isInteger(+priority.value)||+priority.value<1||+priority.value>5)throw Error('Revisa los minutos y la prioridad')
    const settings={goal:+goal.value,priority:+priority.value,days:days.flatMap((v,i)=>v.checked?[i]:[])}
    if(m.courseId===pt)await db.planPortuguese(settings)
    else await db.progress(m.courseId,m.version,x=>Object.assign(x,settings),true)
    await agenda()
   })
  }
 }
 async function combined(rows,i){
  for(let j=i;j<rows.length;j++){
   const {m,state}=rows[j]
   const schedule=new Map(state.cards.map(c=>[c.id,c.due]))
   const due=key=>!(schedule.get(key)>Date.now())
   const row=(await db.list()).courses.find(x=>x.manifest.courseId===m.courseId)
   if(row.ids.vocabulary.some(due)||state.words.some(w=>due(w.id)))return enter(m.courseId,()=>combined(rows,j+1))
  }
  screen('Repaso combinado')
  element(body,'p','Has terminado los repasos pendientes de los cursos importados.')
 }
 async function enter(id,following){
  const {data:d,media}=await storage().load(id)
  const m=d.manifest
  await db.select(id)
  let state=await db.progress(id,m.version)
  const save=async change=>{state=await db.progress(id,m.version,change)}
  const tasks=new Map(d.assessments.map(q=>[q.id,q]))
  const uuid=()=>window.FALA_CLOUD.uuid()
  const title=text=>{
   screen(text)
   const nav=element(body,'nav')
   button(nav,'Mi ruta',route)
   button(nav,'Evaluaciones',()=>question(d.assessments,0))
   button(nav,'Fichas',()=>cards())
   button(nav,'Diccionario',words)
   button(nav,'Competencias',stats)
  }
  function route(){
   title(m.name)
   element(body,'p',state.completed.length+' / '+d.sessions.length+' sesiones · '+(d.curriculum?.instructions||m.description))
   button(body,'Práctica adaptativa',practice)
   button(body,state.exam?'Continuar examen':'Exámenes',exams)
   button(body,'Cuaderno privado',notes)
   button(body,'Metas y logros',motivation)
   const next=d.sessions.find(s=>!state.completed.includes(s.id))
   if(next)button(body,'Continuar · '+next.title,()=>lesson(next))
   for(const mod of d.curriculum?.modules||[{objective:'Sesiones',sessions:d.sessions.map(x=>x.id)}]){
    const a=element(body,'article')
    element(a,'h2',mod.objective)
    for(const k of mod.sessions){
     const s=d.sessions.find(x=>x.id===k)
     button(a,(state.completed.includes(k)?'✓ ':'')+s.title,()=>lesson(s))
    }
   }
  }
  function workshop(q){
   title('Laboratorio · '+q.skill)
   element(body,'h2',q.prompt)
   const panel=element(body,'article')
   let read
   if(q.type==='multiple'){
    const boxes=q.options.map(label=>field(panel,label,'','checkbox'))
    read=()=>boxes.flatMap((box,i)=>box.checked?[i]:[])
   }else if(q.type==='match'||q.type==='order'){
    const rows=(q.type==='match'?q.alternatives:q.options.map((_,i)=>'Posición '+(i+1))).map(label=>select(panel,label,['Elegir…',...q.options]))
    read=()=>{
     const values=rows.map(input=>input.selectedIndex-1)
     if(values.includes(-1)||new Set(values).size!==values.length)throw Error('Usa cada opción una sola vez')
     return values
    }
   }else{
    const input=element(element(panel,'label','Respuesta de práctica, sin guardar'),'textarea')
    input.maxLength=4000
    read=()=>input.value
   }
   const output=element(body,'p')
   output.setAttribute('role','status')
   button(body,'Comprobar propuesta',()=>{
    const grade=Education.grade(q,read())
    if(grade==='blank'){output.textContent='Responde antes de revisar.';return}
    const solution=Array.isArray(q.answer)?q.answer.map(i=>q.options[i]).join(' · '):q.answer
    const label={ok:'Correcto',miss:'Revisa la respuesta',self:'Autoevaluación con referencia',unknown:'Se necesita revisión humana'}[grade]
    output.textContent=label+' · '+solution+' · '+q.why
   })
   element(body,'p','Práctica formativa sin nota. No afecta los resultados del examen.')
  }
  function scenarioScene(s,i=0){
   title(s.objective)
   element(body,'p',s.context)
   if(i===null){
    element(body,'h2','Autoevaluación · no acredita habilidades profesionales')
    for(const text of s.checklist)field(body,text,'','checkbox')
    button(body,'Repetir escenario',()=>scenarioScene(s))
    return
   }
   const step=s.steps[i]
   element(body,'p',step.speaker+' · '+step.line).lang=m.target
   const options=element(body,'article')
   for(const c of step.choices)button(options,c.text,()=>{
    options.replaceChildren()
    element(options,'p',c.feedback).setAttribute('role','status')
    button(options,c.next===null?'Ver lista de cotejo':'Continuar diálogo',()=>scenarioScene(s,c.next)).focus()
   })
  }
  function oral(parent,reference,message){
   const language=m.language.synthesis
   button(parent,'Escuchar y repetir',()=>{
    const voice=SpeechLab.localVoice(language)
    if(!voice)throw Error('Falta una voz local para '+language)
    if(utterance)window.speechSynthesis.cancel()
    const u=new SpeechSynthesisUtterance(reference.value)
    u.voice=voice;u.lang=language;u.rate=.85
    u.onend=u.onerror=()=>{if(utterance===u)utterance=null}
    utterance=u
    window.speechSynthesis.speak(u)
   })
   const history=element(parent,'div')
   button(parent,'Mis grabaciones de este curso',()=>{
    history.replaceChildren()
    return window.FALA_VOICE.render(history,id)
   })
   button(parent,'Grabar repetición local',()=>{
    if(recording)throw Error('Ya hay una grabación en curso.')
    if(!window.MediaRecorder||!navigator.mediaDevices?.getUserMedia)throw Error('Grabación no disponible en este dispositivo.')
    if(!confirm('¿Grabar hasta 60 segundos y guardar en este perfil y curso sin subir a Drive?'))return
    let stream,rec,timer,stopped=false,interrupted=false,started
    const chunks=[],context=reference.value,owner=profileId
    function stop(early=false){
     if(stopped)return
     stopped=true;interrupted=early
     clearTimeout(timer)
     if(rec?.state==='recording')rec.stop()
     stream?.getTracks().forEach(t=>t.stop())
     if(recording?.stop===stop)recording=null
    }
    recording={stop}
    message.textContent='Esperando permiso de micrófono…'
    navigator.mediaDevices.getUserMedia({audio:true}).then(input=>{
     if(stopped){input.getTracks().forEach(t=>t.stop());return}
     stream=input
     rec=new MediaRecorder(stream)
     rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
     rec.onerror=()=>stop(true)
     rec.onstop=async()=>{
      if(!stopped)stop(true)
      try{
       if(window.FALA_PERSONAL.profileId()!==owner)throw Error('Cambió el perfil. No se guardó la toma.')
       const blob=new Blob(chunks,{type:chunks[0]?.type||rec.mimeType})
       await window.FALA_VOICE.save(blob,{context,group:'course:'+id,interrupted,durationMs:Date.now()-started})
       message.textContent='Grabación guardada en el historial del curso.'
      }catch(e){problem(e)}
     }
     started=Date.now();rec.start()
     message.textContent='Grabando…'
     timer=setTimeout(()=>stop(),60000)
    }).catch(()=>{stop(true);message.textContent='No se pudo abrir el micrófono. Revisa el permiso.'})
   })
   button(parent,'Detener grabación',()=>recording?.stop())
  }
  function lesson(s){
   title(s.title)
   for(const r of (d.lab||[]).filter(x=>x.session===s.id)){
    button(body,r.objective,()=>scenarioScene(r))
    for(const q of r.practice||[])button(body,q.prompt,()=>workshop(q))
   }
   for(const r of [...d.curriculum?.readings||[],...d.curriculum?.grammar||[]].filter(x=>x.session===s.id)){
    element(body,'h2',r.title);element(body,'p',r.body)
   }
   for(const c of d.curriculum?.conversations.filter(x=>x.session===s.id)||[]){
    element(body,'h2','Hablar · Lee el diálogo en voz alta')
    for(const line of c.turns)element(body,'p',line).lang=m.target
    const reference=select(body,'Frase de práctica',c.turns)
    const typed=field(body,'Dictado o transcripción','','text')
    const feedback=element(body,'p')
    feedback.setAttribute('role','status')
    oral(body,reference,feedback)
    button(body,'Comparar palabras',()=>{
     const result=SpeechLab.compare(reference.value,typed.value,m.language.recognition)
     feedback.textContent=result?'Coincidencia textual, sin evaluación fonética · '+Math.round(result.coverage*100)+' % · '+result.edits.filter(x=>x[0]!=='igual').map(x=>x.join(' ')).join(' · '):'Escribe o transcribe una frase.'
    })
    const transcript=element(body,'p','Transcripción opcional. La disponibilidad local depende del dispositivo.')
    transcript.setAttribute('role','status')
    const listen=local=>SpeechLab.start(local,items=>{
     transcript.textContent=typed.value=items[0].text
    },error=>{if(error)transcript.textContent='Reconocimiento · '+error},m.language.recognition)
    button(body,'Transcribir en el equipo',()=>listen(true))
    button(body,'Transcribir con servicio externo',()=>listen(false))
    button(body,'Detener voz',()=>SpeechLab.stop())
   }
   const draft=element(body,'details')
   element(draft,'summary','Escritura privada')
   const input=element(element(draft,'label','Escribe un breve resumen de la sesión'),'textarea')
   input.maxLength=4000
   input.value=state.drafts?.find(x=>x.session===s.id)?.text||''
   const note=element(draft,'p','Se guarda en este equipo y en el ZIP integral.')
   note.setAttribute('role','status')
   button(draft,'Guardar borrador',async()=>{
    await save(x=>{x.drafts=[...(x.drafts||[]).filter(r=>r.session!==s.id),{session:s.id,text:input.value}]})
    note.textContent='Borrador guardado'
   })
   button(body,'Practicar',()=>question(s.activities.map(id=>tasks.get(id)),0,s))
  }
  function question(list,i,s){
   const q=list[i],attempt=uuid()
   title('Evaluación · '+(i+1)+' / '+list.length)
   element(body,'h2',q.prompt)
   play(q)
   stopClock=measure()
   const panel=element(body,'div')
   q.options.forEach((option,index)=>button(panel,option,async()=>{
    const elapsed=clock?.()||0
    await save(x=>{
     AdaptiveV6.attempt(x,q,index,attempt,Date.now(),elapsed)
     if(s&&i===list.length-1&&!x.completed.includes(s.id))x.completed.push(s.id)
    })
    panel.replaceChildren()
    element(panel,'p',(index===q.answer?'Correcto. ':'Respuesta correcta · '+q.options[q.answer]+'. ')+q.why).setAttribute('role','status')
    button(panel,i+1<list.length?'Siguiente':'Volver a la ruta',()=>i+1<list.length?question(list,i+1,s):route()).focus()
   }))
  }
  function play(q){
   if(q.audio){
    const audio=element(body,'audio')
    audio.controls=true
    audio.src=audioURL=URL.createObjectURL(new Blob([media[q.audio]],{type:'audio/mpeg'}))
   }
  }
  function motivation(){
   title('Metas y logros')
   const r=Education.motivation(state)
   element(body,'h2',r.points+' puntos · Nivel de práctica '+r.level)
   element(body,'p','Un punto por actividad distinta y por error recuperado, tres por sesión. No acredita nivel académico.')
   element(body,'p','Días de estudio planificados consecutivos · '+r.run+'. Los descansos no rompen la racha.')
   for(const name of r.achievements)element(body,'p','✓ '+name)
   if(r.challenge)element(body,'p','Hoy · '+r.challenge.done+' de '+r.challenge.goal+' actividades distintas')
   const goal=field(body,'Reto diario de 1 a 30 actividades. Cero para desactivar',state.challenge||0,'number')
   button(body,'Guardar reto',async()=>{
    if(!Number.isInteger(+goal.value)||+goal.value<0||+goal.value>30)throw Error('Valor fuera de rango')
    await save(s=>{s.challenge=+goal.value});motivation()
   })
  }
  function practice(){
   title('Práctica adaptativa')
   const minutes=field(body,'Minutos disponibles',state.goal,'number')
   const panel=element(body,'article')
   function render(){
    panel.replaceChildren()
    const n=+minutes.value
    if(!Number.isInteger(n)||n<1||n>480)return
    const list=Education.recommend(d,state,n)
    for(const r of list)element(panel,'p',r.q.skill+' · '+r.reason)
    button(panel,'Iniciar práctica',()=>question(list.map(r=>r.q),0))
   }
   minutes.oninput=render;render()
  }
  async function exams(){
   const e=state.exam
   if(!e){
    title('Exámenes')
    const kind=select(body,'Modalidad',Education.kinds)
    const minutes=field(body,'Duración en minutos',15,'number')
    element(body,'p','El parcial cubre la primera sesión. El diagnóstico toma una pregunta por competencia. Solo el simulacro permite pausa. El reloj continúa al salir.')
    button(body,'Empezar examen',async()=>{
     await save(x=>Education.begin(d,x,kind.value,+minutes.value,Date.now()))
     return exams()
    })
    for(const result of state.exams||[])element(body,'p',result.kind+' · '+new Date(result.at).toLocaleDateString()+' · '+result.hits+' / '+result.total)
    return
   }
   if(!e.remaining&&(e.end<=Date.now()||e.ids.length===e.answers.length)){
    await save(x=>Education.finish(x,tasks,Date.now()))
    title('Resultado · '+e.kind)
    const result=state.exams.at(-1)
    element(body,'p',result.hits+' aciertos de '+result.total)
    for(const [i,id] of e.ids.entries()){
     const q=tasks.get(id)
     if(q.answer!==e.answers[i])element(body,'p',q.prompt+' · '+q.options[q.answer]+' · '+q.why)
    }
    return
   }
   title(e.kind+' · '+(e.answers.length+1)+' / '+e.ids.length)
   if(e.kind==='Simulacro')button(body,e.remaining?'Reanudar':'Pausar',async()=>{
    await save(x=>Education.pause(x,Date.now()));return exams()
   })
   if(e.remaining)return
   element(body,'p','Finaliza el '+new Date(e.end).toLocaleString()+'. Cada respuesta se guarda al elegirla.')
   const q=tasks.get(e.ids[e.answers.length])
   element(body,'h2',q.prompt)
   play(q)
   q.options.forEach((value,i)=>button(body,value,async()=>{
    if(Date.now()<e.end)await save(x=>Education.answer(x,q,i,uuid(),Date.now()))
    return exams()
   }))
  }
  function notes(){
   title('Cuaderno privado')
   const item=select(body,'Actividad',d.assessments.map(q=>q.id+' · '+q.prompt))
   const tag=field(body,'Etiqueta','','text')
   const note=element(element(body,'label','Concepto o nota'),'textarea')
   note.maxLength=4000;tag.maxLength=80
   button(body,'Guardar nota',async()=>{
    if(!note.value.trim())throw Error('Escribe una nota')
    await save(x=>{(x.notes??=[]).push({at:Date.now(),item:d.assessments[item.selectedIndex].id,text:note.value,tag:tag.value})})
    notes()
   })
   const search=field(body,'Buscar en el cuaderno','','search')
   const list=element(body,'article')
   function draw(){
    list.replaceChildren()
    for(const r of state.notes||[]){
     const line=r.tag+' · '+tasks.get(r.item).prompt+' · '+r.text
     if(line.toLowerCase().includes(search.value.toLowerCase()))element(list,'p',line)
    }
   }
   search.oninput=draw;draw()
   button(body,'Exportar notas privadas',()=>Education.download(id+'-notas',{course:id,notes:state.notes||[]}))
  }
  function stats(){
   title('Competencias')
   const result=AdaptiveV6.report(d,state)
   for(const skill of result.skills)element(body,'p',skill.name+' · '+skill.hits+' aciertos en '+skill.n+' intentos · Evidencia '+skill.confidence)
   const period=field(body,'Periodo para informe docente en días',30,'number')
   button(body,'Preparar informe docente',()=>{
    const r=Education.studentReport(d,state,+period.value)
    if(!r.items.length)throw Error('No hay respuestas en este periodo.')
    if(confirm('Exportar '+r.items.length+' intentos del curso '+id+' desde '+r.from+' hasta '+r.to+' (UTC). Incluye día, actividad, competencia y acierto. El informe no está firmado. ¿Guardar en este equipo?'))Education.download('FALA-resultados',r)
   })
   if(result.priorities.length)button(body,'Revisar errores',()=>question(result.priorities.map(x=>tasks.get(x.item)),0))
  }
  function words(){
   title('Diccionario')
   const term=field(body,'Palabra',''),meaning=field(body,'Significado','')
   button(body,'Añadir al mazo privado',async()=>{
    const t=term.value.trim(),v=meaning.value.trim()
    if(!t||!v||t.length>120||v.length>500)throw Error('Revisa la palabra y el significado')
    await save(x=>{
     if([...d.vocabulary,...x.words].some(w=>w.term.toLowerCase()===t.toLowerCase()))throw Error('Palabra duplicada')
     x.words.push({term:t,meaning:v,id:'private:'+uuid()})
    })
    words()
   })
   button(body,'Practicar favoritos',()=>cards(true))
   for(const w of [...state.words,...d.vocabulary]){
    const row=element(body,'p',w.term+' · '+w.meaning+' ')
    const label=()=>state.favorites?.includes(w.id)?'Quitar de favoritos':'Añadir a favoritos'
    const favorite=button(row,label(),async()=>{
     await save(x=>{
      const set=new Set(x.favorites)
      if(set.has(w.id))set.delete(w.id);else set.add(w.id)
      x.favorites=[...set]
     })
     favorite.textContent=label()
    })
   }
  }
  function cards(favorites=false){
   title('Repaso diario · '+m.name)
   const schedule=new Map(state.cards.map(x=>[x.id,x]))
   const word=[...d.vocabulary,...state.words].find(w=>(!favorites||state.favorites?.includes(w.id))&&!(schedule.get(w.id)?.due>Date.now()))
   if(!word){if(following)return following();element(body,'p','No quedan fichas pendientes.');return}
   const id=uuid()
   element(body,'h2',word.term).lang=m.target
   const reveal=button(body,'Ver significado',()=>{
    reveal.remove()
    element(body,'p',word.meaning)
    for(const known of [false,true])button(body,known?'La recordé':'Necesito repasar',async()=>{
     await save(x=>AdaptiveV6.review(x,word,known,id,Date.now()))
     return cards(favorites)
    })
   })
  }
  if(following)return cards()
  route()
 }
 async function resume(){
  if(!window.indexedDB)return
  const idx=await storage().list()
  if(idx.active!==pt){studyLeave();release();await enter(idx.active)}
 }
 function selectRestore(bundle){
  return new Promise(resolve=>{
   const box=element(document.body,'dialog')
   box.setAttribute('aria-label','Elegir cursos para recuperar')
   element(box,'h2','Cursos del respaldo')
   element(box,'p','El perfil de portugués se recuperará en una copia nueva. Selecciona los cursos adicionales. Sus requisitos se incluyen automáticamente.')
   const choices=bundle.index.courses.map(({manifest:m})=>{
    const input=field(box,m.name+' · '+m.version,'','checkbox')
    input.checked=true
    return {id:m.courseId,input}
   })
   element(box,'h3','Datos de cursos adicionales')
   const options=Object.entries({progress:'Sesiones completadas',private:'Notas y borradores',assessment:'Evaluaciones, intentos y examen activo',cards:'Fichas, favoritos y repasos'}).map(([id,label])=>{
    const input=field(box,label,'','checkbox')
    input.checked=true
    return {id,input}
   })
   element(box,'p','Se conservan el vocabulario y el plan de cada curso seleccionado.')
   const done=value=>{box.close();box.remove();resolve(value)}
   box.oncancel=e=>{e.preventDefault();done(null)}
   element(box,'button','Continuar').onclick=()=>done({ids:choices.filter(c=>c.input.checked).map(c=>c.id),exclude:options.filter(c=>!c.input.checked).map(c=>c.id)})
   element(box,'button','Cancelar').onclick=()=>done(null)
   box.showModal()
  })
 }
 return {selectRestore,subset:CourseRuntime.subset,snapshot:()=>window.indexedDB?storage().snapshot():null,verifySnapshot:CourseRuntime.verifySnapshot,
  restore:(profile,bundle)=>CourseRuntime.database(profile).restore(bundle),open:()=>action(library),agenda:()=>action(agenda),diagnostics:()=>action(async()=>diagnostics(await storage().list())),resume:()=>action(resume)}
})()
window.FALA_ROOM=CourseRoom

// Version 1 is a projection of existing answer IDs. Never append synthetic events.
function mastery(rows,now=Date.now(),days=0,tests=[]){
 const groups=['Comprensión auditiva','Comprensión lectora','Vocabulario','Gramática','Producción escrita','Producción oral','Pronunciación','Comunicación cotidiana','Comunicación clínica']
 const skills=groups.map(name=>({name,n:0,errors:0,weight:0,sum:0,score:null,level:'Sin evaluar'}))
 const result={version:3,topics:new Map(),skills,active:0,pause:0,total:0,correct:0}
 const unique=new Map()
 for(const r of rows)if(!unique.has(r.id)||unique.get(r.id).updated<r.updated)unique.set(r.id,r)
 for(const r of unique.values()){
  if(r.updated>now||days&&now-r.updated>days*86400000)continue
  result.active+=r.ms;result.pause+=r.pause
  for(const [key,a] of Object.entries(r.answers)){
   const first=a.firstOk??(a.n===1?a.ok:null)
   if(first!=null){result.total++;result.correct+=Number(first)}
   const index=practiceSkill(r.b,key)
   const topic=result.topics.get(r.i)||{n:0,errors:0}
   topic.n++;topic.errors+=Number(first===false||!a.ok)
   result.topics.set(r.i,topic)
   if(index<0)continue
   const s=skills[index],w=(r.mode==='exam'?1:.8)*(key==='extra'&&r.hintUsed===true?.65:1)/(1+(now-r.updated)/7776000000)
   s.n++;s.weight+=w;s.errors+=Number(first===false||!a.ok)
   s.sum+=w*(a.ok?(first===false?.55:1)/Math.sqrt(Math.min(a.n,4)):0)
  }
 }
 for(const {at,answers,questions,clinical,ratings} of tests){
  if(!at||at>now||days&&now-at>days*86400000)continue
  if(ratings){
   const valid=ratings.filter(v=>v===1||v===0)
   if(valid.length){
    const s=skills[5],w=.4/(1+(now-at)/7776000000)
    s.n++;s.weight+=w;s.sum+=w*valid.filter(Boolean).length/valid.length
    s.self=true
   }
   continue
  }
  questions.forEach((q,j)=>{
   if(!Number.isInteger(answers[j]))return
   const s=skills[clinical?8:[0,1,3,2][q[0]]],ok=answers[j]===q[4],w=1/(1+(now-at)/7776000000)
   s.n++;s.errors+=Number(!ok);s.sum+=ok?w:0;s.weight+=w
  })
 }
 // Only unassisted first answers enter the objective course model.
 for(const e of Lab.events(days,now)){
  if(e.attempt!==1||e.hint||e.score==null)continue
  const ear=['diálogo','dictado','hueco','selección'].includes(e.kind)
  if(ear&&!e.plays||!ear&&!['orden','gramática'].includes(e.kind))continue
  const s=skills[ear?0:e.kind==='gramática'?3:4]
  const w=(e.kind==='selección'||e.kind==='diálogo' ? .55 : .8)/(1+(now-e.at)/7776000000)
  s.n++;s.weight+=w;s.sum+=w*e.score;s.errors+=Number(!e.score)
 }
 for(const s of skills)if(s.n){
  s.score=Math.round(100*(s.sum+1)/(s.weight+2))
  s.confidence=s.self?'Autoevaluación':s.weight<3?'Confianza baja':s.weight<10?'Confianza media':'Confianza alta'
  s.level=s.n<3?'Evidencia insuficiente':s.score<40?'Dominio inicial':s.score<70?'En desarrollo':s.score<86?'Consolidado':'Dominio avanzado'
 }
 return result
}
function assessmentEvidence(){
 return [
  ...oral.attempts.filter(a=>a.end).map(a=>({at:a.end,ratings:a.turns.flatMap(t=>t.ratings)})),
  ...diagnostic.attempts.map(a=>({at:a.finished,answers:a.answers,questions:diagnosticQuestions})),
  ...checkpoints.attempts.map(a=>({at:a.end,answers:a.answers,questions:checkpointBank[a.form]})),
  ...advancedData.attempts.filter(a=>a.form>=4&&a.form<8).map(a=>({at:a.end,answers:a.answers,questions:advancedForms[a.form].items,clinical:true}))
 ]
}
function smartPlan(next){
 const weak=mastery(analytics.records,Date.now(),0,assessmentEvidence()).skills.filter(s=>s.errors>=2&&s.score<70).sort((a,b)=>a.score-b.score)[0]
 const cards=[],add=(title,why,action)=>cards.push('<button class=row onclick="'+action+'"><span>'+title+'<small>'+why+'</small></span></button>')
 const priority=Academy.homePriority()
 if(priority)cards.push(priority)
 const clinical=Array.from({length:14},(_,i)=>i).find(i=>!med[i<8?'c'+i:'r'+(i-8)]?.done)
 if(weak?.name==='Comunicación clínica'){
  const topic=clinicalPractice()
  add(topic.title,'Repasa el lenguaje de esta estación clínica','go(9,'+topic.exercise+')')
 }
 else if(profile.focus===2&&clinical!=null)add((clinical<8?casesMed[clinical]:jobsMed[clinical-8])[0],'Práctica de portugués médico pendiente','go(9,'+clinical+')')
 if(weak&&weak.name!=='Comunicación clínica'){
  const target={'Comprensión auditiva':'go(5,'+Math.floor(next/6)+')','Gramática':'go(8)','Vocabulario':'go(4)','Comprensión lectora':'go(11)'}[weak.name]
  if(target)add('Reforzar '+weak.name.toLowerCase(),'Has cometido varios errores en esta competencia',target)
 }
 if(profile.intensity!==0&&studyReviewQueue().length)add('Repasar errores','Tienes ejercicios de recuperación pendientes','studyReviewView()')
 if(!done(next)&&profile.minutes===45)add('Continuar tu lección',state[next]?'Retoma tu actividad pendiente':'Siguiente sesión del curso','go(1,'+next+')')
 if(queue().length&&weak?.name!=='Vocabulario')add('Repasar vocabulario',queue().some(k=>memory[k])?'Hay tarjetas vencidas':'Practica palabras nuevas','go(4)')
 if(!done(next)&&profile.minutes!==45)add('Continuar tu lección','Siguiente actividad del curso','go(1,'+next+')')
 if(!cards.length)add('Práctica acumulativa','Comprueba qué recuerdas del curso','recallHome()')
 const select=(key,label,options)=>'<label>'+label+' <select onchange="planSetting(\''+key+'\',this.value)">'+options.map(([v,text])=>'<option value="'+v+'" '+((key==='goal'?checkpoints.days:profile[key]??1)===v?'selected':'')+'>'+text+'</option>').join('')+'</select></label>'
 return '<section class=smartPlan><h2>Recomendado para ti</h2>'+cards.slice(0,profile.minutes===5?1:2).join('')+(profile.minutes===5?'':Lab.recommend())+
 '<details><summary>Configurar plan de estudio</summary>'+select('goal','Días por semana',[1,2,3,4,5,6,7].map(v=>[v,v]))+select('focus','Prioridad',[[0,'Gramática'],[1,'Voz'],[2,'Portugués médico']])+select('intensity','Repasos',[[0,'Breves'],[1,'Normales'],[2,'Intensivos']])+'</details></section>'
}
function skillView(days=30){
 const m=mastery(analytics.records,Date.now(),days,assessmentEvidence()),cards=Object.values(memory),now=Date.now()
 const total=cards.reduce((n,c)=>n+(Number.isSafeInteger(c.reviews)?c.reviews:0),0)
 const hits=cards.reduce((n,c)=>n+(Number.isSafeInteger(c.hits)?c.hits:0),0)
 const habit=habitModel()
 const target=habit.goal*profile.minutes
 const measured=Math.round(window.FALA_INSIGHTS.model(analytics.records,dur,now,habit.goal).week.activeMs/60000)
 const focus=[...m.topics].filter(([,t])=>t.errors>=2).sort((a,b)=>b[1].errors-a[1].errors).slice(0,3)
 const percent=(a,b)=>b?Math.round(100*a/b)+' %':'Sin datos'
 return '<article id="skills"><h2>Competencias</h2><div class=pick>'+[7,30,90,0].map(n=>'<button aria-pressed="'+(days===n)+'" onclick="document.getElementById(\'skills\').outerHTML=skillView('+n+')">'+(n?n+' días':'Todo')+'</button>').join('')+'</div><p>Bloques según última actividad · '+Math.round(m.active/60000)+' min activos · '+Math.round(m.pause/60000)+' min en pausa · Primer intento '+percent(m.correct,m.total)+'</p>'+
 m.skills.map(s=>'<p>'+s.name+' · '+s.level+(s.n?' · '+s.n+(s.self?' autoevaluaciones':' respuestas')+' · '+s.confidence:'')+(s.n>=3?'<br><progress max="100" value="'+s.score+'" aria-label="'+s.name+'"></progress>':'')+'</p>').join('')+
 (focus.length?'<h3>Temas para reforzar</h3>'+focus.map(([i,t])=>'<button class=row onclick="go(1,'+i+')">'+practiceTopic(i,0).lesson+' · '+t.errors+' ejercicios con errores</button>').join(''):'')+
 '<h3>Últimos siete días</h3><p>'+habit.active+' de '+habit.goal+' días · Objetivo '+target+' min · '+measured+' min de bloques · '+Math.max(0,measured-target)+' min adicionales</p>'+
 '<h3>Memoria actual</h3><p>'+ (deck.length-cards.length)+' nuevas · '+cards.filter(c=>c.due<=now).length+' pendientes · '+cards.filter(c=>c.due>now&&c.step<4).length+' aprendiendo · '+cards.filter(c=>c.due>now&&c.step>=4).length+' consolidadas · Recuerdo declarado en repasos '+percent(hits,total)+'</p><button onclick="go(4)">Practicar tarjetas</button><h3>FALA Med</h3><p>'+Object.values(med).filter(v=>v.done).length+' de 14 prácticas de idioma completadas</p><button onclick="go(9)">Practicar portugués médico</button></article>'
}
function rateAdaptive(k,g){
 const previous=memory[k],card=schedule(k,g)
 const count=key=>Number.isSafeInteger(previous?.[key])&&previous[key]>=0?previous[key]:0
 card.reviews=count('reviews')+Number(!!previous)
 card.hits=count('hits')+Number(!!previous&&g>0)
 card.lapses=count('lapses')+Number(!g)
 card.last=Date.now()
 if(g&&card.lapses>1)card.due=card.last+Math.round((card.due-card.last)*Math.max(.5,1-card.lapses/(card.reviews+2)))
 if(g)card.label=Math.round((card.due-card.last)/8640000)/10+' días'
 return card
}

function memoryBatch(now=Date.now()){
 const limit=Math.max(3,Math.round(profile.minutes*[.5,1,1.5][[0,1,2].includes(profile.intensity)?profile.intensity:1]))
 return queue(now).filter(k=>batchFilter===-1||(batchFilter===-2?memory[k]?.lapses>0:owner[k]===batchFilter)).sort((a,b)=>Number(!!memory[b])-Number(!!memory[a])||
  (memory[b]?.lapses||0)-(memory[a]?.lapses||0)||
  (memory[a]?.due||0)-(memory[b]?.due||0)).slice(0,limit)
}

function reviewOptions(){
 const topics=[...new Set(queue().map(k=>owner[k]))]
 return '<details><summary>Elige tu repaso</summary><button onclick="startBatch(-1)">Programado</button><button onclick="startBatch(-2)">Errores vencidos</button><button onclick="go(9,14)">Terminología médica</button><label>Tema <select onchange="if(this.value)startBatch(Number(this.value))"><option value="">Selecciona una sesión</option>'+
 topics.map(i=>'<option value="'+i+'">'+titles[i]+'</option>').join('')+'</select></label></details>'
}
function startBatch(filter){
 batchFilter=filter
 batchRemaining=memoryBatch().length
 if(!batchRemaining&&filter!==-1){
  batchFilter=-1
  A.innerHTML='<article><h2>No hay tarjetas vencidas para esta selección</h2><button onclick="go(4)">Repaso programado</button></article>'
  return
 }
 memoryView()
}
function planSetting(key,value){
 if(key==='goal'){
  checkpoints.days=Number(value)
  checkpointSave();go(0);return
 }
 setPlan(key,value)
}
function clinicalPractice(){
 const missed=[0,0,0,0]
 for(const a of advancedData.attempts){
  if(a.end&&a.form>=4&&a.form<8)advancedForms[a.form].items.forEach((q,i)=>{
   if(Number.isInteger(a.answers[i])&&a.answers[i]!==q[4])missed[a.form-4]++
  })
 }
 const index=missed.indexOf(Math.max(...missed))
 return {title:advancedForms[index+4].title,exercise:[0,1,2,7][index]}
}
function hasActivePractice(){
 return Boolean(activeStudy||oralActive||languageActive||recallActive)
}

function practiceSkill(b,key){
 if(key==='transfer')return [0,0,2,0,1,4][b]
 if(b===1&&/^d\d+$/.test(key))return 0
 if(b===2&&/^r\d+$/.test(key))return 2
 if(key==='extra')return b===1?0:4
 if(/^quiz\d+$/.test(key)&&b===5)return 7
 return -1
}
function practiceTopic(i,b){
 return {unit:units[Math.floor(i/6)],lesson:titles[i],activity:blockNames[b]}
}
function clinicalCategories(){
 const groups=[
  ['Síntomas y localización',[0,1,2]],
  ['Anamnesis y antecedentes',[3,4,5]],
  ['Comunicación con pacientes y familiares',[6,7]],
  ['Entrevista de residencia',[8,9,10,11,12,13]]]
 return '<details class="clinicalTopics"><summary>Prácticas por tema</summary>'+groups.map(([title,ids])=>
  '<h3>'+title+'</h3>'+ids.map(i=>'<button class=row onclick="go(9,'+i+')">'+(i<8?casesMed[i]:jobsMed[i-8])[0]+(med[i<8?'c'+i:'r'+(i-8)]?.done?' · Completada':'')+'</button>').join('')).join('')+
  '<button class=row onclick="go(9,14)">Terminología clínica</button></details>'
}
function trainingHints(panel,r,model,kind){
 if(r.mode!=='training'||kind==='challenge')return
 const hint=document.createElement('details'),title=document.createElement('summary'),text=document.createElement('p')
 const guided=kind==='reinforce'
 title.textContent=guided?'Pista de refuerzo':'Ver una pista'
 const words=model.trim().split(/\s+/)
 text.lang='pt-BR'
 text.textContent=words.map(word=>word.slice(0,guided&&word.length>4?2:1)+'…').join(' ')
 hint.append(title,text)
 hint.ontoggle=()=>{
  if(!hint.open||activeStudy?.r!==r||r.hintUsed)return
  r.hintUsed=true;studySave()
 }
 panel.querySelector('#studyPrompt').after(hint)
}

// Shared by Capacitor and the static package. All educational state stays in the engine.
function setTheme(mode){
 if(!['light','dark','auto'].includes(mode))mode='auto'
 document.documentElement.dataset.theme=mode
 document.documentElement.dataset.palette=mode==='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):mode
 try{localStorage.setItem('fala:appearance',mode)}catch{}
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode))
}
function readingOptions(scale,density,motion){
 const root=document.documentElement
 root.dataset.reading=['normal','large','extra'].includes(scale)?scale:'normal'
 root.dataset.density=density==='compact'?'compact':'normal'
 root.dataset.motion=motion==='reduce'?'reduce':'system'
 try{localStorage.setItem('fala:reading',JSON.stringify([root.dataset.reading,root.dataset.density,root.dataset.motion]))}catch{}
}
function initAppearance(){
 try{const pref=JSON.parse(localStorage.getItem('fala:reading'));if(Array.isArray(pref))readingOptions(...pref)}catch{}
 let mode
 try{mode=localStorage.getItem('fala:appearance')}catch{}
 setTheme(mode)
 matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{
  if(document.documentElement.dataset.theme==='auto')setTheme('auto')
 })
 const offline=()=>{document.getElementById('network').hidden=navigator.onLine}
 window.addEventListener('offline',offline)
 window.addEventListener('online',offline)
 offline()
}
function uiIcon(n){
 const custom={9:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',12:'M5 4h14v17H5zM9 2h6v4H9zM8 11h8M8 16h5',13:'M3 12h4l3-8 4 16 3-8h4',14:'M3 6h5m4 0h9M3 18h10m4 0h4M8 4h4v4H8zM13 16h4v4h-4z',15:'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6',16:'M4 12a8 8 0 1 0 8-8 8 8 0 0 0-8 8M12 7v5l3 2'}
 return iconWith(custom[n]||navPaths[n])
}
function menu(p){
 const active=[1,7].includes(p)?1:[0,2,14].includes(p)?p:13
 const primary=[[0,'Inicio'],[1,'Curso'],[13,'Practicar'],[2,'Progreso'],[14,'Ajustes']]
 const links=list=>list.map(([n,label])=>'<button '+(n===active?'class=on aria-current=page':'')+' onclick="go('+n+')">'+uiIcon(n)+Immerse.label(label)+'</button>').join('')
 return '<nav class=desktop aria-label="Principal"><b class=logo>FALA<i>.</i></b>'+links(primary)+'<hr>'+links([[7,'Mi ruta'],[3,'Biblioteca'],[10,'Diccionario']])+'</nav><nav class=dock aria-label="Principal">'+links(primary)+'</nav>'
}
function uiLinks(list){
 return '<div class=tiles>'+list.map(([n,label,action])=>'<button onclick="'+(action||'go('+n+')')+'"><span>'+uiIcon(n)+'</span>'+Immerse.label(label,true)+'</button>').join('')+'</div>'
}
function quickPractice(){
 return uiLinks([[15,'Hablar','Lab.home()'],[9,'Portugués médico'],[4,'Repasar'],[12,'Simulacros']])
}
function uiStats(){
 const h=habitModel(),m=window.FALA_INSIGHTS.model(analytics.records,dur,Date.now(),h.goal)
 return '<div class=figures>'+[[1,h.count+' / 156','Sesiones',h.count,156,'go(1)'],[13,h.streak+' días','Racha actual',null,0,'habitHome()'],[2,h.active+' / '+h.goal,'Días · meta semanal',h.active,h.goal,'go(2,1)'],[16,m.week.activeMs?studyHrs(m.week.activeMs):"0 min",'Tiempo · 7 días',null,0,'go(2,2)']].map(([n,v,label,x,max,action])=>'<button onclick="'+action+'">'+uiIcon(n)+'<b>'+v+'</b><small>'+label+'</small>'+(x===null?'':'<progress aria-label="'+label+'" value="'+Math.min(x,max)+'" max="'+max+'"></progress>')+'</button>').join('')+'</div>'
}
function dashboardView(next){
 queueMicrotask(()=>window.FALA_AUTOSYNC?.render())
 const [label,title,desc,button,action]=plan(next)
 const focus=['Gramática','Voz','Medicina']
 A.innerHTML=`<div class="line greeting"><div><button class="courseLink" onclick="Academy.catalog()">${Immerse.label("Mis cursos",true)} · pt-BR</button><h1 lang="pt-BR">${window.FALA_SYNC.name()==='Mi perfil'?'Olá!':'Olá, '+window.FALA_SYNC.name()+'!'}</h1><button id="syncIndicator" onclick="go(2,4)">Nube</button></div>
 <div class=pick aria-label="Tiempo disponible">${[5,15,45].map(m=>`<button aria-pressed="${profile.minutes===m}" onclick="setPlan('minutes',${m})">${m} min</button>`).join('')}</div></div>
 ${profile.minutes===15?'<div class=pick>'+focus.map((s,j)=>`<button aria-pressed="${profile.focus===j}" onclick="setPlan('focus',${j})">${s}</button>`).join('')+'</div>':''}
 <section class=banner><div><strong>${label} · ${profile.minutes} min</strong><h2>${title}</h2><p>${desc}</p><button onclick="${action}">${button} →</button></div></section>
 ${profile.minutes!==45?'<button class=row onclick="go(1,'+next+')">Continuar curso · '+titles[next]+' →</button>':''}
 <button class="row" onclick="Academy.plan()">Plan del día · ${[5,10,15,20,30,45,60][Academy.prefs().duration]} min</button><button class="row" id="resumeExam" onclick="Academy.home()">Evaluaciones · ${window.FALA_BOOK?.read().active?"Retomar intento":"Diagnóstico y práctica"}</button>
 ${smartPlan(next)}${uiStats()}<h2>Práctica rápida</h2><button class=row onclick="Academy.cards()">${Immerse.label("Fichas",true)}</button>${quickPractice()}
 <div class=duo><article><h2>Tu próxima sesión</h2><small>Semana ${1+Math.floor(next/6)} · Día ${next+1}</small><button class=row onclick="go(1,${next})">${titles[next]} →</button><button onclick="go(7)">Ver mi ruta</button></article>
 <article><h2>Tu plan</h2><button class=row onclick="diagnosticHome()">${diagnosticLatest()?'Consultar diagnóstico':'Conocer mi nivel'} →</button><button onclick="checkpointHome()">Configurar mi plan</button></article></div>
 ${attempts.some(x=>!x.closed)?'<button class=row onclick="go(12)">Retomar simulacro pendiente →</button>':''}
 ${window.FALA_OTA?'<button class=row id=falaUpdateLink onclick="go(14)">Actualizaciones</button>':''}`
 window.FALA_OTA?.refresh()
}
function practiceView(){
 A.innerHTML='<h1>'+Immerse.label('Practicar')+'</h1>'+quickPractice()+'<h2>Escucha y conversación</h2>'+uiLinks([[5,'Laboratorio de voz'],[6,'Escenas'],[11,'Historias'],[15,'Mis grabaciones','voiceHistoryHome()']])+
 '<h2>Lengua y memoria</h2>'+uiLinks([[8,'Gramática'],[10,'Diccionario'],[4,'Repaso acumulativo','recallHome()'],[1,'FALA Língua','languageHome()']])+
 (pending().length?'<button class=row onclick="review()">Repasar errores · '+pending().length+'</button>':'')+
 '<h2>Evaluaciones</h2>'+uiLinks([[12,'Centro de evaluación','Academy.home()'],[7,'Diagnóstico','diagnosticHome()'],[2,'Controles','checkpointHome()'],[12,'Evaluación integral','advancedHome()'],[3,'Biblioteca']])
}
function readingSettings(){
 const attrs=document.documentElement.dataset
 const choice=(title,key,items)=>'<label>'+title+'<select id="pref-'+key+'" onchange="readingOptions(...[&quot;reading&quot;,&quot;density&quot;,&quot;motion&quot;].map(k=>document.getElementById(&quot;pref-&quot;+k).value))">'+items.map(([value,name])=>'<option value="'+value+'" '+(attrs[key]===value?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'
 return '<article><h2>Accesibilidad en este equipo</h2>'+choice('Texto','reading',[['normal','Normal'],['large','Grande'],['extra','Muy grande']])+choice('Espacio','density',[['normal','Normal'],['compact','Compacto']])+choice('Movimiento','motion',[['system','Sistema'],['reduce','Reducido']])+'</article>'
}
function settingsView(){
 A.innerHTML='<h1>Ajustes</h1><article>'+Immerse.selector()+'</article><article><h2>Apariencia</h2><div class=pick>'+['auto','light','dark'].map((m,i)=>`<button data-mode="${m}" aria-pressed="${document.documentElement.dataset.theme===m}" onclick="setTheme('${m}')">${['Sistema','Claro','Oscuro'][i]}</button>`).join('')+'</div></article>'+
 readingSettings()+'<h2>Perfil y aprendizaje</h2>'+
 uiLinks([[3,'Mis cursos','Academy.catalog()'],[2,'Agenda multicurso','CourseRoom.agenda()'],[3,'Diagnóstico de almacenamiento','CourseRoom.diagnostics()'],[2,'Mis perfiles','go(2,3)'],[4,'Google Drive','go(2,4)'],[3,'Biblioteca y descargas'],[1,'Respaldo integral','recoveryHome()']])+
 '<article><h2>Privacidad</h2><p>Los cursos importados, las notas y los borradores se guardan en este equipo y en el ZIP del perfil. No se envían a Drive. Los informes docentes se exportan solo cuando lo eliges. Evita datos de pacientes reales.</p></article>'+
 (document.querySelector('link[rel="help"]')?'<a class=row href="./presentacion/">Acerca de FALA e instalación</a>':'')+
 (window.FALA_OTA?.panel()||'<article><h2>Actualizaciones web</h2><p>Cuando haya una versión lista, termina tu sesión y cierra todas las ventanas de FALA. Al volver a abrir se aplicará la actualización.</p></article>')
}
function progressView(index){
 const tab=Math.max(0,Math.min(4,index)),s=stats()
 const tabs=['Resumen','Actividad','Analíticas','Perfil','Nube']
 A.innerHTML='<h1>Mi progreso</h1><nav class="pick progressTabs" aria-label="Mi progreso">'+tabs.map((t,n)=>`<button aria-pressed="${n===tab}" onclick="go(2,${n})">${t}</button>`).join('')+'</nav>'
 if(tab===4){A.insertAdjacentHTML("beforeend",window.FALA_DRIVE.panel());window.FALA_DRIVE.openPanel();return}
 if(tab===3){
  A.insertAdjacentHTML('beforeend',window.FALA_SYNC.panel())
  document.getElementById('legacyCopies').insertAdjacentHTML('beforeend',legacyBackup())
  return
 }
 if(tab===2){A.innerHTML+=skillView()+uiLinks([[13,'Resultados','Academy.results()'],[2,'Informes','Academy.reports()'],[15,'Evolución oral','Lab.stats()'],[2,'Objetivos y refuerzo','personalInsightsHome()'],[7,'Plan adaptativo','qualityHome()']])+studySummary()
  const chart=document.querySelector('#analytics .studyAdvice')
  if(chart){
   const detail=document.createElement('details')
   detail.innerHTML='<summary>Gráficos, duración e historial</summary>'
   while(chart.nextSibling)detail.append(chart.nextSibling)
   chart.after(detail)
  }
  return
 }
 if(tab===1){
  A.innerHTML+='<div class=cloudLayout>'+activityChart()+calendar(s)+'</div>'+'<p>Actividad comprobada en los últimos siete días.</p>'+uiLinks([[2,'Metas y hábitos','habitHome()'],[15,'Grabaciones','voiceHistoryHome()'],[12,'Notas e historial'],[11,'Historias']])+'<details><summary>Autoevaluaciones orales por semana</summary>'+(units.map((u,n)=>state[n*6+5]?.marks?'<article><b>'+u+'</b><p>'+report(state[n*6+5])+'</p></article>':'').join('')||'<p>Sin autoevaluaciones todavía.</p>')+'</details>'
  return
 }
 A.innerHTML+=uiStats()+summary().replace('Detalle por semana','Mi curso')+
 uiLinks([[1,'Detalle por semana'],[7,'Mis controles','checkpointHome()'],[4,'Repasar · '+s.due],[8,'Gramática · '+misses().length]])+
 '<button class=row onclick="qualityHome()">Ver recomendaciones personalizadas →</button>'
}
function activityChart(){
 const days=studyTotals(analytics.records).days.slice(-7)
 const max=Math.max(2700000,...days.map(d=>d.ms))
 return '<article><h2>Tiempo por día</h2><div class=bars>'+days.map(d=>{
  const name=new Date(d.date+'T12:00:00').toLocaleDateString('es-PE',{weekday:'short'})
  return `<button aria-label="${d.date} · ${studyHrs(d.ms)}" onclick="document.getElementById('dayValue').textContent=this.getAttribute('aria-label')"><span style="height:${Math.max(3,d.ms/max*80)}px"></span>${name}</button>`
 }).join('')+'</div><output id=dayValue>Selecciona un día para ver el tiempo activo.</output></article>'
}
function audioLibrary(){
 const section=document.createElement('article')
 section.innerHTML='<h2>Audios del curso</h2><label for="audioQuery">Buscar en los '+sounds.length+' audios</label><input type=search id=audioQuery placeholder="Palabra o frase en portugués"><p role=status></p><div></div>'
 A.querySelector('#device').after(section)
 const input=section.querySelector('input'),list=section.querySelector('div')
 function filter(){
  const query=input.value.toLowerCase().trim()
  const ids=sounds.map((s,i)=>i).filter(i=>sounds[i].toLowerCase().includes(query))
  section.querySelector('p').textContent=ids.length+' resultados'
  list.replaceChildren()
  function more(offset){
   for(const i of ids.slice(offset,offset+6)){
    const row=document.createElement('details'),summary=document.createElement('summary')
    summary.lang='pt-BR'
    summary.textContent=(i+1)+' · '+sounds[i]
    row.append(summary)
    row.insertAdjacentHTML('beforeend',soundButtons(sounds[i]))
    list.append(row)
   }
   if(offset+6<ids.length){
    const next=document.createElement('button')
    next.textContent='Mostrar más'
    next.onclick=()=>{next.remove();more(offset+6)}
    list.append(next)
   }
  }
  more(0)
 }
 input.oninput=filter
 filter()
}

function legacyBackup(){return '<article id=backup>Los aciertos reflejan el último intento completo, sin sumar repasos. El avance se guarda en este navegador. Para cambiar de dispositivo, exporta el archivo y ábrelo desde aquí con Importar.<br><button class=cta onclick="backup()">Exportar</button> <button onclick="document.querySelector(\'#file\').click()">Importar</button><input hidden id=file type=file accept=".json" onchange="restore(this)"><br><button onclick="undoImport()">Deshacer última importación</button></article>'}
function iconWith(path){return icon(0).replace(paths[0],path)}

function go(p=0,i=-1){studyLeave();clearInterval(examTick);release();document.querySelector('#paper')?.remove?.();
stopSound()
let count=titles.filter((_,j)=>done(j)).length,next=titles.findIndex((_,j)=>!done(j));if(next<0)next=0;if(profile.last>=0&&state[profile.last]&&!done(profile.last))next=profile.last
document.querySelector('aside').innerHTML=menu(p);scrollTo(0,0)
if(p===0)return dashboardView(next)
if(p===2)return progressView(i)
if(p===13)return practiceView()
if(p===14)return settingsView()
if(p===12)return testPage(i);if(p===11)return tale(i);if(p===10)return lex();if(p===9)return medPage(i);if(p===8)return i<0?gmenu():guide(i);if(p===5)return lab(Math.max(0,i));if(p===6)return sim(Math.max(0,i));if(p===7){route();scrollTo(0,0);return}
if(p===4){startBatch(-1);scrollTo(0,0);return}
let rows=titles.map((t,j)=>'<button class=row onclick="go(1,'+j+')"><span class=symbol>'+icon(done(j)?8:[4,5,5,6,6,7][j%6])+'</span><span>'+t+'<small>Día '+(j+1)+' · '+(p==2?(state[j]?.checked?score(j)+' de '+quiz[j].length+' aciertos':'Sin evaluar'):topics[j])+'</small></span><span class=end>'+(done(j)?'✓':state[j]?'Retomar':'›')+'</span></button>')
let progress=pending().length?'<button class=row onclick="review()">'+icon(5)+' Repasar errores ('+pending().length+') →</button>':''
if(p===0||p===2)progress='<button class=row onclick="go(4)"><span class=symbol>'+iconWith(navPaths[4])+'</span><span>FALA Memory<small>'+stats().due+' por repasar · '+(queue().length-stats().due)+' nuevas</small></span><span class=end>→</span></button>'+progress
let toolsPanel=progress; if(!p)progress='';let active=Math.floor(next/6)
for(let unit of units.keys()){
 if(!p&&unit!==active)continue
 let c=Array.from({length:6},(_,j)=>done(unit*6+j)).filter(Boolean).length
 progress+='<details class=unit '+(unit===active?'open':'')+'><summary>Semana '+(unit+1)+' · '+units[unit]+' <small>'+c+'/6</small></summary>'+rows.slice(unit*6,unit*6+6).join('')+'</details>'}
if(!p)progress+='<button class=row onclick="go(7)">Explorar las 26 semanas →</button>'
rows=''
A.innerHTML='<header><strong>Português brasileiro</strong><small>'+(i<0?count+' / 156 sesiones':'Semana '+(Math.floor(i/6)+1))+'</small></header>'
if(p===1&&i<0)A.innerHTML+='<h1>Lecciones</h1><button class=row onclick="go(8)">Guías de gramática · 26 semanas →</button>'+progress+rows
if(p===3)A.innerHTML+='<h1>Biblioteca</h1><article id=device></article><button class=row onclick="printCourse()">Imprimir o guardar semanas 3–26</button><button class=row onclick="csv()">Descargar 180 tarjetas · CSV</button>'+['01_FALA_Plan','02_FALA_Malla','03_FALA_Libro_1','04_FALA_Cuaderno_1'].map((f,j)=>'<a class=row target=_blank href="'+f+'.pdf">'+icon(1)+['Plan maestro','Malla curricular','Libro del estudiante','Cuaderno y solucionario'][j]+'<small class=end>PDF ↗</small></a>').join('')
if(p===3){appPanel();audioLibrary()}if(p===1&&i>=0){
let s=state[i]??={a:[],txt:''};profile.last=i;save()
A.innerHTML+='<div class=line><button onclick="go(1)">← Lecciones</button><div>'+(i?'<button onclick="go(1,'+(i-1)+')">Anterior</button>':'')+(i<155?'<button onclick="go(1,'+(i+1)+')">Siguiente →</button>':'')+'</div></div><h1>'+titles[i]+'</h1><p>45 min de práctica guiada · Tu trabajo se guarda por bloque en este navegador.</p><article><h3>Misión del día</h3><p>'+transferMissions[Math.floor(i/6)][i%6]+'</p><small>Usa Transferencia del día en cualquiera de los seis bloques para llevar lo aprendido a una situación nueva.</small></article><section id=work></section>'
A.innerHTML+='<button class=row onclick="go(8,'+Math.floor(i/6)+')">Gramática · '+guides[Math.floor(i/6)][0]+' →</button>'+(i<6?'<a class=row target=_blank href="04_FALA_Cuaderno_1.pdf#page='+(i+1)+'">Cuaderno original · práctica adicional ↗</a>':'')
if(i>=102&&i<126||i>=138&&i<144)A.innerHTML+='<button class=row onclick="go(9)">FALA Med · Practicar una entrevista →</button>'
if(i%6===5)A.innerHTML+='<article><h3>Autoevaluación oral</h3><p>0: todavía no · 1: con ayuda · 2: sin apoyo</p>'+['Comprendí el mensaje','Comuniqué los datos','Me hice entender','Respondí al cambio'].map((name,j)=>'<label>'+name+'<select onchange="mark('+i+','+j+',this.value)">'+['Sin evaluar','0','1','2'].map((v,k)=>'<option '+((s.marks?.[j]??0)===k?'selected':'')+' value="'+k+'">'+v+'</option>').join('')+'</select></label>').join('')+'<p id=oral>'+report(s)+'</p></article>'
A.innerHTML+='<article><button onclick="go(5,'+Math.floor(i/6)+')">Laboratorio de voz</button> '+(i>=12?'<button onclick="go(6,'+(Math.floor(i/6)-2)+')">Simular escena</button>':'')+'</article>';workshop(i,s.practice?.page??0)
}scrollTo(0,0)}
function answer(i,j,k){let s=state[i];if(s.fixed)delete s.fixed[j];s.a[j]=k;s.checked=false;if(s.practice)s.practice.ok5=false;save();document.querySelectorAll('.result').forEach(x=>x.remove())}
function check(i){if(quiz[i].some((_,j)=>state[i].a[j]==null))return alert('Responde todas las preguntas.');state[i].checked=true;track(1);save();if(activeStudy?.r.i===i&&activeStudy.r.b===5)quiz[i].forEach((q,j)=>studyAnswer('quiz'+j,state[i].a[j]===q[2]));workshop(i,5)}
function report(s){
let v=Array.from({length:4},(_,j)=>Number(s.marks?.[j]||0)-1)
if(!v.every(x=>[0,1,2].includes(x)))return 'Evalúa las cuatro habilidades para obtener una recomendación.'
let total=v.reduce((a,b)=>a+b,0)
return total+'/8 · '+(total<4?'Vuelve a practicar dos turnos con apoyo.':total<6||v.includes(0)?'Practica el aspecto más difícil con nuevos datos.':'Prueba otra escena sin guion.')}
function mark(i,j,v){let m=state[i].marks??={};m[j]=Number(v);save();document.querySelector('#oral').textContent=report(state[i])}
function finish(i){let s=state[i];if(!s.checked||!s.txt.trim())return alert('Comprueba las respuestas y completa la producción libre.');if(blockNames.some((_,n)=>!s.practice?.['ok'+n]))return;s.done=true;s.practice.page=0;track(16);save();go(2);window.FALA_AUTOSYNC?.sessionComplete();A.insertAdjacentHTML('afterbegin','<article><strong>Día '+(i+1)+' · 6 bloques completados</strong><h2>'+score(i)+' de '+quiz[i].length+' aciertos</h2><p>Mañana, antes de leer, recupera la frase de cierre y cambia un dato.</p>'+(i<155?'<button class=cta onclick="go(1,'+(i+1)+')">Abrir día '+(i+2)+' →</button>':'')+'</article>')}
const localCache='fala-pages-local',courseMeta='fala-pages-meta',courseRelease='43',coursePointer='./__fala_course_snapshot__',assets=['./','rio.svg','app.webmanifest','icon180.png','icon192.png','icon512.png','01_FALA_Plan.pdf','02_FALA_Malla.pdf','03_FALA_Libro_1.pdf','04_FALA_Cuaderno_1.pdf','fala-boot.js','fala-app.js']
let promptInstall,downloading=false
const supported=()=>!!(navigator.serviceWorker&&window.caches&&window.isSecureContext)
async function registerApp(){
 if(!supported())return false
 try{await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});return true}catch{return false}
}
window.addEventListener?.('beforeinstallprompt',e=>{e.preventDefault();promptInstall=e;let b=document.querySelector('#installBtn');if(b)b.hidden=false})
window.addEventListener?.('appinstalled',()=>{promptInstall=null;let b=document.querySelector('#installBtn');if(b)b.hidden=true})
async function installApp(){
 if(!promptInstall)return
 let p=promptInstall;promptInstall=null;document.querySelector('#installBtn').hidden=true
 await p.prompt()
}
async function courseCacheInfo(){
 try{if(await caches.has(courseMeta)){let meta=await caches.open(courseMeta),r=await meta.match(coursePointer),data=r?await r.json():null;if(data&&/^fala-pages-snapshot-\d+$/.test(data.name)&&await caches.has(data.name))return data;if(data?.previous&&/^fala-pages-snapshot-\d+$/.test(data.previous.name)&&await caches.has(data.previous.name))return data.previous}}catch{}
 return await caches.has(localCache)?{name:localCache,release:'legacy'}:null
}
async function appPanel(){
 let panel=document.querySelector('#device')
 if(!panel)return
 if(window.FALA_NATIVE){panel.innerHTML='<h3>FALA en este dispositivo</h3><p>Las 156 sesiones, los cuatro PDF y los 412 MP3 vienen incluidos con la aplicación. Estudia sin conexión. Exporta tu progreso antes de desinstalar o cambiar de teléfono.</p>';return}
 panel.innerHTML='<h3>FALA en este dispositivo</h3><p>Voz sintética: Piper · Faber (pt-BR). Descarga los MP3 si quieres escuchar los diálogos sin conexión.</p><button hidden id=installBtn class=cta onclick="installApp()">Instalar FALA</button><details><summary>Cómo instalar</summary><p>Si tu navegador ofrece instalar aplicaciones, elige Instalar FALA o busca la opción de instalación en el menú. En iPhone, abre el enlace en Safari y busca Compartir → Agregar a pantalla de inicio. Activa Abrir como app web si aparece. Abre FALA desde el nuevo ícono antes de guardar la copia local. Si no aparece esa opción, usa un marcador.</p></details><h3>Estudiar sin conexión</h3><p>Guarda el curso y cuatro PDF en un dispositivo de confianza. Quien use este perfil del navegador podrá ver la copia incluso sin iniciar sesión. La copia del curso y la descarga de audios se gestionan por separado.</p><p id=localStatus role=status>Comprobando disponibilidad…</p><button id=localSave hidden class=cta onclick="cacheCourse()">Guardar copia local</button> <button hidden id=localDelete onclick="removeCourse()">Retirar copia</button><p><small>Instalar no descarga el curso. El navegador puede liberar espacio. Exporta tu progreso por separado en Progreso.</small></p><h3>Audios sin conexión</h3><p>412 audios · aproximadamente 12,4 MB. Se guardan en este dispositivo de confianza; las voces de otros textos dependen del dispositivo.</p><progress id=voiceProgress max=412 value=0 aria-label="Audios descargados"></progress><p id=voiceStatus role=status>Comprobando…</p><button id=voiceSave hidden class=cta onclick="cacheVoices()">Descargar audios</button> <button id=voiceRemove hidden onclick="removeVoices()">Retirar audios</button>'
 panel.querySelector('#installBtn').hidden=!promptInstall
 let msg=panel.querySelector('#localStatus')
 try{
 if(!await registerApp())throw Error()
 let info=await courseCacheInfo(),cached=info&&await caches.open(info.name)
 let ok=cached&&(await Promise.all(assets.map(f=>cached.match(f,{ignoreVary:true})))).every(Boolean)
 msg.textContent=downloading?'Preparando copia…':ok?(info.release===courseRelease?'Copia completa y actualizada.':'Copia anterior disponible. Actualízala para usar los módulos nuevos sin conexión.'):cached?'Copia incompleta. Vuelve a descargarla.':'Sin copia local.'
 let btn=panel.querySelector('#localSave');btn.hidden=downloading;btn.textContent=cached?'Actualizar copia':'Guardar copia local'
 panel.querySelector('#localDelete').hidden=!cached||downloading
 await voicePanel()
 }catch{msg.textContent='Modo sin conexión no disponible en este navegador o alojamiento.'}
}
async function cacheCourse(){
 if(downloading)return
 downloading=true
 let msg=document.querySelector('#localStatus')
 msg.textContent='Preparando copia…';document.querySelector('#localSave').disabled=true;document.querySelector('#localDelete').hidden=true
 let error='',stage=null,committed=false
 try{
 if(!navigator.onLine||!await registerApp())throw Error()
 let reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(reject,10000))])
 if(!reg.active)throw Error()
 let files=await Promise.all(assets.map(async(f,i)=>{
 let r=await fetch(f+'?falaDownload=1',{cache:'no-store',redirect:'error'})
 if(!r.ok||r.status!==200)throw Error()
 let data=await r.arrayBuffer(),start=new TextDecoder().decode(data.slice(0,1024))
 if(!data.byteLength||(i===0&&!start.includes('name="fala-app"'))||(i===1&&!start.includes('<svg'))||(i===2&&JSON.parse(start).short_name!=='FALA')||(i>2&&i<6&&new Uint8Array(data)[0]!==137)||(i>=6&&i<10&&!start.startsWith('%PDF'))||(i>=10&&(!start.includes(i===10?'FALA_BOOT_V1':'falaStorage')||!start.includes('FALA_CACHE_RELEASE_'+courseRelease))))throw Error()
 return new Response(data,{headers:{'Content-Type':i===0?'text/html;charset=utf-8':i===1?'image/svg+xml':i===2?'application/manifest+json':i<6?'image/png':i<10?'application/pdf':'text/javascript;charset=utf-8'}})
 }))
 let previous=await courseCacheInfo();stage='fala-pages-snapshot-'+Date.now();let c=await caches.open(stage)
 await Promise.all(files.map((r,i)=>c.put(assets[i],r)))
 let meta=await caches.open(courseMeta);await meta.put(coursePointer,new Response(JSON.stringify({name:stage,release:courseRelease,previous:previous?{name:previous.name,release:previous.release}:null}),{headers:{'Content-Type':'application/json'}}));committed=true
 // Keep the previous complete snapshot as a fallback until the next successful update.
 for(let key of await caches.keys())if(/^fala-pages-snapshot-\d+$/.test(key)&&key!==stage&&key!==previous?.name)await caches.delete(key)
 }catch{error='No se pudo completar la descarga. Comprueba la conexión, el acceso y el espacio libre.'}
 finally{if(stage&&!committed)try{await caches.delete(stage)}catch{};downloading=false;if(document.querySelector('#device')){await appPanel();if(error&&document.querySelector('#localStatus'))document.querySelector('#localStatus').textContent=error}}
}
const voiceCache='fala-pages-voices'
let voiceDownloading=false
async function voicePanel(){
 let panel=document.getElementById('voiceStatus');if(!panel)return
 try{
  let c=await caches.open(voiceCache),count=(await c.keys()).filter(r=>/\/voz\/\d+\.mp3$/.test(new URL(r.url).pathname)).length
  let p=document.getElementById('voiceProgress'),b=document.getElementById('voiceSave'),remove=document.getElementById('voiceRemove')
  if(!p||!b||!remove)return
  p.max=sounds.length;p.value=count;b.hidden=voiceDownloading||count===sounds.length;remove.hidden=voiceDownloading||count===0
  b.textContent=count?'Continuar descarga':'Descargar audios'
  panel.textContent=voiceDownloading?'Descargando · '+count+'/'+sounds.length:count===sounds.length?'Audios listos para escucharse sin conexión.':count+'/'+sounds.length+' audios guardados.'
 }catch{panel.textContent='Almacenamiento de audios no disponible.'}
}
function isAudioBytes(bytes){return bytes.length>128&&((bytes[0]===73&&bytes[1]===68&&bytes[2]===51)||(bytes[0]===255&&(bytes[1]&224)===224))}
async function cacheVoices(){
 if(voiceDownloading)return
 voiceDownloading=true;let fail=false
 try{
  if(!navigator.onLine||!await registerApp())throw Error()
  let reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(reject,10000))]);if(!reg.active)throw Error()
  if(typeof caches==='undefined')throw Error()
  let c=await caches.open(voiceCache),existing=new Set((await c.keys()).map(r=>r.url))
  let paths=Array.from({length:sounds.length},(_,i)=>new URL('voz/'+i+'.mp3',location.href).href).filter(url=>!existing.has(url))
  await voicePanel()
  for(let n=0;n<paths.length;n+=6){
   let result=await Promise.allSettled(paths.slice(n,n+6).map(async url=>{
    let r=await fetch(url+'?falaDownload=1',{cache:'no-store',redirect:'error'})
    if(!r.ok||r.status!==200)throw Error()
    let bytes=new Uint8Array(await r.arrayBuffer());if(!isAudioBytes(bytes))throw Error()
    await c.put(url,new Response(bytes,{headers:{'Content-Type':'audio/mpeg','Content-Length':String(bytes.byteLength)}}))
   }))
   await voicePanel()
   if(result.some(x=>x.status==='rejected'))throw Error()
  }
 }catch{fail=true}
 finally{voiceDownloading=false;await voicePanel();if(fail&&document.getElementById('voiceStatus'))document.getElementById('voiceStatus').textContent+=' Descarga interrumpida. Puedes continuar más tarde.'}
}
async function removeVoices(){if(!voiceDownloading&&confirm('¿Retirar los audios descargados? Tu progreso no se modifica.')){await caches.delete(voiceCache);await voicePanel()}}
async function removeCourse(){
 if(!downloading&&confirm('¿Retirar el curso descargado? Tu avance se conserva.')){for(let key of await caches.keys())if(key===localCache||key===courseMeta||/^fala-pages-snapshot-\d+$/.test(key))await caches.delete(key);await appPanel()}
}


function snapshot(){return {schema:2,analytics,diagnostic,checkpoints,oral,recallData,languageData,advancedData,exportedAt:new Date().toISOString(),fala:state,memory,grammar,med,profile,stories:storyState,attempts}}
function applyCopy(input){return window.FALA_PERSONAL.atomicImport(()=>applyCopyInner(input))}
function applyCopyInner(input){
 studyLeave();advancedStop();languagePause();recallPause();oralPause();if(input.advancedData){advancedData=input.advancedData;advancedSave()}if(input.languageData){languageData=input.languageData;languageSave()}if(input.recallData){recallData=input.recallData;recallSave()}if(input.oral){oral=input.oral;oralSave()}if(input.checkpoints){checkpoints=input.checkpoints;checkpointSave()}if(input.diagnostic){diagnostic=input.diagnostic;diagnosticSave()}if(input.analytics){analytics=input.analytics;studySave()}state=input.fala;attempts=input.attempts??attempts;storyState=input.stories??storyState;profile=input.profile??profile;med=input.med??med;grammar=input.grammar??grammar;memory=input.memory??memory;save();go(2)
}
function undoImport(){
 try{let copy=falaStorage.getItem('falaBeforeImport');if(!copy)return alert('No hay una importación anterior en este navegador.')
 if(confirm('¿Volver al momento anterior a la última importación? Los cambios posteriores se perderán.')){applyCopy(JSON.parse(copy));falaStorage.removeItem('falaBeforeImport')}}
 catch{alert('No se pudo recuperar la copia anterior.')}
}
function describeCopy(o){return Object.values(o.fala).filter(x=>x.done).length+' lecciones terminadas · '+(o.memory?Object.keys(o.memory).length+' tarjetas':'sin sección de tarjetas')}
function backup(){if(window.FALA_PERSONAL?.exportBackup)return window.FALA_PERSONAL.exportBackup();let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(snapshot())]));a.download='FALA-'+day()+'.json';a.click()}
async function restore(el){if(!el.files.length)return;try{let input=JSON.parse(await el.files[0].text()),obj=input.fala;if('advancedData' in input&&!validAdvanced(input.advancedData))throw Error();if('languageData' in input&&!validLanguage(input.languageData))throw Error();if('recallData' in input&&!validRecall(input.recallData))throw Error();if('oral' in input&&!validOral(input.oral))throw Error();if('checkpoints' in input&&!validCheckpoints(input.checkpoints))throw Error();if('diagnostic' in input&&!validDiagnostic(input.diagnostic))throw Error();if('analytics' in input&&!validAnalytics(input.analytics))throw Error();if('attempts' in input&&!validTests(input.attempts))throw Error();if('stories' in input&&!validStories(input.stories))throw Error();if('profile' in input&&!validProfile(input.profile))throw Error();if('med' in input&&!validMed(input.med))throw Error();if('grammar' in input&&!validG(input.grammar))throw Error();if('memory' in input&&!validMemory(input.memory))throw Error();if(!obj||Array.isArray(obj)||typeof obj!='object'||Object.entries(obj).some(([k,v])=>!(String(+k)===k&&Number.isInteger(+k)&&+k>=0&&+k<titles.length&&Array.isArray(v.a)&&typeof v.txt=='string')))throw Error();if(input.schema!=null&&input.schema!==2)throw Error()
 let date=Number.isFinite(Date.parse(input.exportedAt))?new Date(input.exportedAt).toLocaleString('es-PE'):'Sin fecha'
 if(confirm('Respaldo: '+date+'\n'+describeCopy(input)+'\n\nEn este navegador: '+describeCopy(snapshot())+'\n\n¿Reemplazar los apartados incluidos? No se combinan. Podrás deshacer la última importación.')){
 try{falaStorage.setItem('falaBeforeImport',JSON.stringify(snapshot()))}catch{return alert('No hay espacio para proteger tu avance actual. Importación cancelada.')}
 applyCopy(input)}else el.value=''}catch{alert('Archivo no válido')}}
// FALA Analytics v1: independent, additive browser-local records.
const analyticsKey='falaAnalytics1'
let analytics={version:1,records:[]}, activeStudy=null, studyMode='training', studyLast=0, studyPulse=0, studySaved=0, studyError=false
const validStudyFields=f=>f==null||(typeof f==='object'&&!Array.isArray(f)&&Object.entries(f).every(([k,v])=>/^[a-zA-Z0-9_-]{1,40}$/.test(k)&&Number.isSafeInteger(v)&&v>=0))
const validStudyReto=r=>r==null||(r&&['reinforce','fluency','challenge','practice'].includes(r.kind)&&Number.isInteger(r.index)&&r.index>=0&&r.index<100)
function validSprint(s){return s==null||(s&&s.version===1&&Array.isArray(s.items)&&s.items.length===3&&s.items.every(x=>x&&typeof x.text==='string'&&x.text.length<=1800&&typeof x.done==='boolean'))}
function validStudyReview(r){return r==null||(r&&typeof r==='object'&&!Array.isArray(r)&&Object.entries(r).every(([k,v])=>/^\d{1,3}-[0-5]-(?:[dr]\d+|quiz\d+|transfer)$/.test(k)&&v&&Number.isSafeInteger(v.due)&&v.due>=0&&Number.isInteger(v.step)&&v.step>=0&&v.step<=4&&Number.isSafeInteger(v.tries)&&v.tries>=0))}
function validAnalytics(a){
 return a?.version===1&&(a.intensive==null||typeof a.intensive==='boolean')&&validStudyReview(a.review)&&Array.isArray(a.records)&&a.records.every(r=>r&&typeof r.id==='string'&&/^[a-z0-9-]+$/.test(r.id)&&Number.isInteger(r.i)&&r.i>=0&&r.i<156&&Number.isInteger(r.b)&&r.b>=0&&r.b<6&&['training','exam'].includes(r.mode)&&[r.start,r.updated,r.ms,r.pause].every(v=>Number.isSafeInteger(v)&&v>=0)&&typeof r.done==='boolean'&&r.answers&&typeof r.answers==='object'&&Object.values(r.answers).every(v=>v&&typeof v.ok==='boolean'&&Number.isSafeInteger(v.n)&&v.n>=1&&(v.firstOk==null||typeof v.firstOk==='boolean'))&&validStudyFields(r.fields)&&validStudyReto(r.reto)&&validSprint(r.sprint)&&validTransfer(r.transfer)&&typeof r.extra==='string'&&r.extra.length<=1800&&typeof r.extraDone==='boolean'&&(!r.days||(typeof r.days==='object'&&!Array.isArray(r.days)&&Object.entries(r.days).every(([k,v])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isSafeInteger(v)&&v>=0))))&&new Set(a.records.map(r=>r.id)).size===a.records.length
}
try{let a=JSON.parse(falaStorage.getItem(analyticsKey));if(validAnalytics(a))analytics=a}catch{}
try{if(falaStorage.getItem('falaAnalyticsMode')==='exam')studyMode='exam'}catch{}
function studySave(){try{falaStorage.setItem(analyticsKey,JSON.stringify(analytics));studyError=false}catch{studyError=true;const n=document.getElementById('studyHint');if(n)n.textContent='No se pudo guardar el tiempo. Exporta tu respaldo.'}}
function studyRecord(i,b){return [...analytics.records].reverse().find(r=>r.i===i&&r.b===b&&!r.done)}
function newStudy(i,b,mode,now=Date.now()){return {id:now.toString(36)+'-'+Math.random().toString(36).slice(2),i,b,mode,start:now,updated:now,ms:0,pause:0,done:false,answers:{},extra:'',extraDone:false,days:{},fields:{},reto:null,sprint:null}}
function studyAccuracy(r){let a=Object.values(r?.answers||{});return {hits:a.filter(v=>v.ok).length,total:a.length,tries:a.reduce((s,v)=>s+v.n,0),firstHits:a.filter(v=>v.firstOk===true).length,firstTotal:a.filter(v=>typeof v.firstOk==='boolean').length}}
function studyDecision(r,goal,prior=null){
 let a=studyAccuracy(r),p=studyAccuracy(prior),signal=a.total?a:p
 if(signal.total&&signal.hits/signal.total<.8)return 'reinforce'
 if(signal.total&&signal.hits/signal.total>=.8&&r.ms>=goal)return 'fluency'
 if(signal.total&&signal.hits/signal.total>=.8&&r.ms<goal*.75)return 'challenge'
 if(!signal.total&&r.ms<goal*.75)return 'practice'
 return 'practice'
}
function studyFmt(ms){let t=Math.max(0,Math.floor(ms/1000));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
function studyTick(now=performance.now()){
 if(!activeStudy)return
 let s=activeStudy,r=s.r,delta=Math.max(0,Math.min(2500,Math.round(now-studyPulse)))
 studyPulse=now
 if(s.running){
  if(document.hidden){s.running=false;s.reason='hidden';studySave();return studyPaint()}
  r.ms+=delta;r.updated=Date.now();r.days??={};let k=day();r.days[k]=(r.days[k]||0)+delta;if(s.field){r.fields??={};r.fields[s.field]=(r.fields[s.field]||0)+delta}
  let busy=(player&&!player.paused)||window.speechSynthesis?.speaking||capture?.state==='recording'
  if(!busy&&now-studyLast>([0,3].includes(r.b)?300000:180000)){s.running=false;s.reason='idle';studySave()}
 }else if(s.reason==='manual'&&!document.hidden){r.pause+=delta;r.updated=Date.now()}
 if(now-studySaved>=5000){studySave();studySaved=now}
 studyPaint()
}
function studyLeave(){if(activeStudy){studyTick();studySave();activeStudy=null}}
function studyEnter(i,b){
 if(activeStudy?.r.i===i&&activeStudy.r.b===b){studyTick();activeStudy.field=null;studyMount();return}
 studyLeave()
 let r=studyRecord(i,b)
 activeStudy={r:r||newStudy(i,b,studyMode),running:false,reason:r?'resume':'new',stored:!!r}
 studyPulse=studyLast=performance.now();studyMount()
}
function studyStart(){
 let s=activeStudy;if(!s||s.running)return
 if(!s.stored){s.r.mode=studyMode;analytics.records.push(s.r);s.stored=true}
 s.running=true;s.reason='';studyPulse=studyLast=performance.now();studySave();studyPaint()
}
function studyPause(reason='manual'){if(!activeStudy?.running)return;studyTick();activeStudy.running=false;activeStudy.reason=reason;studySave();studyPaint()}
function studyModeChange(value){if(!activeStudy?.stored){studyMode=value;try{falaStorage.setItem('falaAnalyticsMode',value)}catch{};activeStudy.r.mode=value;studyPaint()}}
function studyInteract(e){
 let s=activeStudy;if(!s)return
 if(!e.target.closest('#work')||e.target.closest('#studyTimer, .steps'))return
 studyLast=performance.now()
 if(!s.stored&&s.reason==='new')studyStart()
 else if(!s.running&&['idle','resume','hidden'].includes(s.reason))studyStart()
 let node=e.target.closest('textarea[id],button[id],input[name],label')
 let field=node?.id==='studyResponse'||node?.id==='studyCompare'?'extra':node?.id?.startsWith('in')?node.id.slice(2):node?.id?.startsWith('btn')?node.id.slice(3):node?.name&&/^q\d+$/.test(node.name)?node.name:null
 if(field&&/^[a-zA-Z0-9_-]{1,40}$/.test(field)&&s.field!==field){studyTick();s.field=field}
 else if(!field&&e.type==='pointerdown'){studyTick();s.field=null}
}
function studyFieldBlur(e){if(activeStudy?.field&&e.target.matches('textarea,input[type=radio]')){studyTick();activeStudy.field=null}}
function studyAnswer(id,ok){let s=activeStudy;if(!s)return;if(!s.stored)studyStart();studyTick();let a=s.r.answers[id];s.r.answers[id]={ok,n:(a?.n||0)+1,...(!a?{firstOk:ok}:a.firstOk==null?{}:{firstOk:a.firstOk})};studySave();studyPaint()}
function studyOffer(i,b){
 let s=activeStudy
 if(s?.stored&&s.r.i===i&&s.r.b===b&&s.r.mode==='training'&&analytics.intensive&&!transferDone(s.r)&&s.r.ms<dur[b]*45000){studyTransfer();document.getElementById('studyTransferPanel').scrollIntoView({block:'start'});document.getElementById('notice').textContent='Modo intensivo: completa la transferencia recomendada o desactiva el modo en el cronómetro. No tienes que esperar a que llegue a cero.';return true}
 if(!s?.stored||s.r.i!==i||s.r.b!==b||s.r.mode!=='training'||s.r.extraDone||sprintDone(s.r)||transferDone(s.r)||s.offered)return false
 let decision=window.FALA_INSIGHTS.adapt(analytics.records,s.r,studyDecision(s.r,dur[b]*60000),dur[b]*60000);if(s.r.ms>=dur[b]*45000&&!['reinforce','fluency'].includes(decision))return false
 s.offered=true;if(s.r.ms<dur[b]*30000){studySprint();document.getElementById('studySprintPanel').scrollIntoView({block:'start'});document.getElementById('notice').textContent='Todavía queda tiempo. Completa la práctica intensiva o pulsa Continuar otra vez.'}else{studyExtra();document.getElementById('studyExtra').scrollIntoView({block:'start'});document.getElementById('notice').textContent='Reto recomendado según tu tiempo y resultados. Hazlo o pulsa Continuar otra vez.'}return true
}
function studyFinish(i,b){let s=activeStudy;if(!s||s.r.i!==i||s.r.b!==b)return;if(!s.stored)return;studyTick();s.r.done=true;s.r.updated=Date.now();studySave();activeStudy=null}
function studyPaint(){
 let s=activeStudy,n=document.getElementById('studyTimer');if(!s||!n)return
 let r=s.r,goal=dur[r.b]*60000,remaining=goal-r.ms,tooLong=remaining<=0
 n.querySelector('#studyClock').textContent=(tooLong?'+':'')+studyFmt(tooLong?Math.abs(remaining):Math.ceil(remaining/1000)*1000)
 n.querySelector('#studyBar').value=Math.min(goal,r.ms)
 n.dataset.over=tooLong?'yes':remaining<=60000?'soon':'no'
 n.querySelector('#studyToggle').textContent=s.running?'Pausar':s.stored?'Reanudar':'Iniciar'
 n.querySelector('#studyMode').disabled=s.stored
 n.querySelector('#studyMode').value=r.mode
 let a=studyAccuracy(r)
 let lessonMs=studySum(analytics.records.filter(x=>x.i===r.i),x=>x.ms);n.querySelector('#studyMeta').textContent='Lección acumulada '+studyFmt(lessonMs)+' · Activo '+studyFmt(r.ms)+' · Pausa '+studyFmt(r.pause)+(a.total?' · '+a.hits+'/'+a.total+' coincidencias exactas':'')
 let hint=studyError?'No se pudo guardar. Exporta tu respaldo.':tooLong?'Tiempo objetivo cumplido. Puedes continuar.':s.running?(remaining<=60000?'Queda menos de un minuto.':'Cronómetro en marcha'):(s.reason==='idle'?'Pausa por inactividad.':s.reason==='hidden'?'Pausa al salir de la aplicación.':'Listo para estudiar.')
 if(n.querySelector('#studyHint').textContent!==hint)n.querySelector('#studyHint').textContent=hint
 n.querySelector('#studyBoost').hidden=!(s.stored&&r.mode==='training');n.querySelector('#studySprintBtn').hidden=!(s.stored&&r.mode==='training');n.querySelector('#studyTransferBtn').hidden=!(r.mode==='training');n.querySelector('#studyIntensive').checked=analytics.intensive===true;n.querySelector('#studyIntensive').disabled=r.mode!=='training'
}
function sprintTasks(i,b){
 let d=classData(i),pairs=d.lines.filter(x=>x[0]&&x[1]),a=pairs[i%pairs.length],c=pairs[(i+1)%pairs.length],e=pairs[(i+2)%pairs.length],pt=a[0],es=a[1]
 let exact=(label,p)=>({label,prompt:p[1],model:p[0],exact:true,audio:null})
 let open=(label,prompt,model,audio=null)=>({label,prompt,model,exact:false,audio})
 if(b===0)return [open('Escucha sin texto','Escucha y anota tres palabras o expresiones que reconozcas. No abras la referencia hasta terminar.',d.audio,d.audio),open('Comprensión','Resume en dos frases lo que sucede y señala un detalle concreto.',d.key,d.audio),open('Verificación','Vuelve a escuchar, corrige tus notas y escribe una expresión que no habías detectado.',pt,a[0])]
 if(b===1)return [a,c,e].map((p,j)=>({label:'Dictado de transferencia '+(j+1),prompt:'Escucha la frase, escríbela de memoria y compara. Luego pronúnciala sin leer.',model:p[0],exact:true,audio:p[0]}))
 if(b===2)return [exact('Recuperación de una expresión',a),exact('Segunda expresión',c),open('Transferencia','Cambia un dato de la segunda expresión y formula una pregunta relacionada en portugués.',c[0])]
 if(b===3)return [open('Escena sin guion',d.mission,pt,a[0]),open('Cambio de papel','Interpreta a la otra persona. Habla en voz alta durante 45–60 segundos. Escribe una de tus intervenciones.',c[0]),open('Reparación','Imagina que no entendiste una palabra. Pide aclaración en portugués y retoma la escena. Registra las frases que usaste.','Pode repetir, por favor?')]
 if(b===4)return [open('Borrador extendido','Escribe un texto de 25 a 40 palabras relacionado con: '+tasks[i],models[i]),open('Revisión dirigida','Identifica un verbo, una preposición y una expresión que quieras corregir; escribe las tres correcciones.',d.rule),open('Transferencia escrita','Reescribe tu mensaje para un interlocutor diferente; cambia al menos dos datos y una pregunta.',models[i])]
 return [exact('Recuperación sin consultar',a),exact('Segundo reto de memoria',c),open('Resumen de sesión','Escribe qué aprendiste en tres frases: una expresión útil, un error corregido y un objetivo para mañana.',e[0])]
}
function sprintDone(r){return !!r.sprint?.items.every(x=>x.done)}
function studySprint(reopen=false){
 let s=activeStudy;if(!s)return
 if(!reopen&&(!s.stored||(!s.running&&s.reason!=='manual')))studyStart()
 let r=s.r;r.sprint??={version:1,items:Array.from({length:3},()=>({text:'',done:false}))}
 let tasks=sprintTasks(r.i,r.b),panel=document.getElementById('studySprintPanel');if(!panel)return
 panel.hidden=false;panel.innerHTML='<article><h3>Práctica intensiva · '+blockNames[r.b]+'</h3><p>Completa estas tres tareas sin consultar la referencia primero. El cronómetro continúa si está activo. Las respuestas libres se revisan con el modelo; no reciben una calificación automática.</p><div id=sprintItems></div><p id=sprintStatus role=status></p></article>'
 let list=panel.querySelector('#sprintItems')
 tasks.forEach((t,j)=>{
  let x=r.sprint.items[j],card=document.createElement('div');card.className='exercise sprintItem'
  card.innerHTML='<h4></h4><p></p>'+(t.audio?'<button class=sprintListen>Escuchar</button> ':'')+'<label>Tu intento<textarea maxlength=1800 rows=3></textarea></label><button class=sprintCheck>Comparar / revisar</button><p class=sprintFeedback role=status></p><button class=sprintComplete>Marcar tarea practicada</button>'
  card.querySelector('h4').textContent=t.label;card.querySelector('p').textContent=t.prompt
  let input=card.querySelector('textarea');input.id='insprint'+j;input.value=x.text
  input.oninput=()=>{x.text=input.value;x.done=false;compared=false;studyLast=performance.now();studySave();sprintStatus()}
  let listen=card.querySelector('.sprintListen');if(listen)listen.onclick=()=>{studyLast=performance.now();say(t.audio)}
  let msg=card.querySelector('.sprintFeedback'),compared=x.done
  card.querySelector('.sprintCheck').onclick=()=>{if(!input.value.trim()){msg.textContent='Escribe tu intento antes de comparar.';return}let ok=norm(input.value)===norm(t.model);if(t.exact)studyAnswer('sprint'+j,ok);compared=true;msg.textContent=(t.exact?(ok?'Coincide. ':'Revisa la diferencia. '):'Referencia para autoevaluar: ')+t.model}
  card.querySelector('.sprintComplete').onclick=()=>{if(!input.value.trim()||!compared){msg.textContent='Completa y compara el intento primero.';return}x.done=true;studySave();sprintStatus();msg.textContent='Tarea practicada.'}
  if(x.done)msg.textContent='Tarea practicada.'
  list.append(card)
 })
 function sprintStatus(){let n=r.sprint.items.filter(x=>x.done).length;panel.querySelector('#sprintStatus').textContent=n+'/3 tareas practicadas'+(n===3?' · Práctica intensiva completada.':'')}
 sprintStatus();studySave()
}
function studyMount(){
 let w=document.querySelector('#work');if(!w)return
 w.insertAdjacentHTML('afterbegin','<section id=studyTimer aria-label="Cronómetro de actividad"><div class=studyTop><div><small>Tiempo restante · '+dur[activeStudy.r.b]+' min objetivo</small><strong id=studyClock>00:00</strong></div><button class=cta id=studyToggle onclick="activeStudy.running?studyPause():studyStart()">Iniciar</button></div><progress id=studyBar aria-label="Tiempo activo" max="'+dur[activeStudy.r.b]*60000+'" value=0></progress><div id=studyMeta></div><div class=studyBottom><small id=studyHint role=status></small><select id=studyMode aria-label="Modo de cronómetro" onchange="studyModeChange(this.value)"><option value=training>Entrenamiento</option><option value=exam>Examen</option></select></div><button id=studyBoost hidden onclick="studyExtra()">Reto adicional</button> <button id=studySprintBtn hidden onclick="studySprint()">Práctica intensiva</button> <button id=studyTransferBtn onclick="studyTransfer()">Transferencia del día</button><label><input id=studyIntensive type=checkbox onchange="setIntensive(this.checked)"> Modo intensivo · exige una transferencia si terminas muy pronto</label></section><section id=studyTransferPanel hidden></section><section id=studyExtra hidden></section><section id=studySprintPanel hidden></section>')
 studyPaint()
 if(activeStudy.r.extra||activeStudy.r.extraDone)studyExtra()
 if(activeStudy.r.sprint)studySprint(true)
 if(activeStudy.r.transfer)studyTransfer(true)
}
function studyExtra(){
 let s=activeStudy;if(!s)return;if(!s.stored)studyStart()
 let r=s.r,prior=[...analytics.records].reverse().find(x=>x!==r&&x.b===r.b&&x.done&&studyAccuracy(x).total),d=classData(r.i),mistake=Object.entries(r.answers).find(([k,v])=>/^[dr]\d+$/.test(k)&&!v.ok),wrongIndex=mistake?Number(mistake[0].slice(1)):null,kind=r.reto?.kind||window.FALA_INSIGHTS.adapt(analytics.records,r,studyDecision(r,dur[r.b]*60000,prior),dur[r.b]*60000),index=r.reto?Math.min(r.reto.index,d.clues.length-1):wrongIndex!=null&&wrongIndex<d.clues.length?wrongIndex:r.i%d.clues.length,pair=d.clues[index],model=r.b===1?(d.drill[index]||pair[0]):pair[0],translation=r.b===1?(d.clues.find(x=>x[0]===model)?.[1]||pair[1]):pair[1]
 r.reto={kind,index};studySave()
 let prompts={reinforce:'Reconstruye esta expresión en portugués sin mirar el modelo: '+translation,fluency:'Di esta expresión tres veces sin leer y escríbela de memoria: '+translation,challenge:'Escribe en portugués una variante de esta expresión cambiando un dato, y añade una pregunta relacionada: '+translation,practice:['Escucha la expresión y escribe lo que entiendes. Después, repítela sin mirar.','Escribe de memoria la expresión en portugués: '+translation,'Traduce al portugués: '+translation,'Di una respuesta diferente a la escena y escribe una frase que usaste.','Escribe tres frases nuevas vinculadas con la misión de hoy.','Recupera una expresión en portugués: '+translation][r.b]}
 let strict=kind==='reinforce'||kind==='fluency'||(kind==='practice'&&[1,2,5].includes(r.b))
 let panel=document.getElementById('studyExtra');panel.hidden=false
 panel.innerHTML='<article><h3>'+({reinforce:'Refuerzo de precisión',fluency:'Entrenamiento de fluidez',challenge:'Reto de mayor dificultad',practice:'Práctica adicional'}[kind])+'</h3><p id=studyPrompt></p>'+(r.b===0?'<button id=studyListen>Escuchar expresión</button>':'')+'<label for=studyResponse>Tu respuesta</label><textarea id=studyResponse rows=3 maxlength=1800></textarea><button id=studyCompare>Comparar con referencia</button><p id=studyFeedback role=status></p><button id=studyDone>Registrar reto completado</button></article>'
 panel.querySelector('#studyPrompt').textContent=prompts[kind];let input=panel.querySelector('#studyResponse');input.value=r.extra;trainingHints(panel,r,model,kind)
 input.oninput=()=>{r.extra=input.value;r.extraDone=false;studyLast=performance.now();studySave()}
 if(r.b===0)panel.querySelector('#studyListen').onclick=()=>{studyLast=performance.now();say(model)}
 panel.querySelector('#studyCompare').onclick=()=>{if(!input.value.trim())return;let ok=norm(input.value)===norm(model);if(strict)studyAnswer('extra',ok);panel.querySelector('#studyFeedback').textContent=(strict?(ok?'Correcto. ':'Revisa la expresión. '):'Referencia para tu autoevaluación: ')+model}
 panel.querySelector('#studyDone').onclick=()=>{if(!input.value.trim()){panel.querySelector('#studyFeedback').textContent='Escribe tu respuesta primero.';return}r.extraDone=true;studySave();panel.querySelector('#studyFeedback').textContent='Reto adicional registrado.';document.getElementById('advance').scrollIntoView({block:'center'})}
 if(r.extraDone)panel.querySelector('#studyFeedback').textContent='Reto adicional registrado.'
}
function studyDate(t){let d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const studySum=(rows,fn)=>rows.reduce((a,r)=>a+fn(r),0)
function studyDays(rows,n,now=new Date()){
 return Array.from({length:n},(_,j)=>{let d=new Date(now);d.setDate(d.getDate()-n+1+j);let k=studyDate(d),ms=studySum(rows,r=>r.days&&Object.keys(r.days).length?(r.days[k]||0):studyDate(r.updated)===k?r.ms:0);return {date:k,ms}})
}
function studySessions(rows){
 let groups=new Map()
 for(let r of rows){if(!groups.has(r.i))groups.set(r.i,[]);groups.get(r.i).push(r)}
 return [...groups].map(([i,rs])=>{
  let blocks=Array.from({length:6},(_,b)=>rs.filter(r=>r.b===b&&r.done).sort((a,b)=>b.updated-a.updated)[0]||null)
  let complete=blocks.every(Boolean),ms=complete?studySum(blocks,r=>r.ms):null
  return {i,complete,blocks:blocks.filter(Boolean).length,ms,allMs:studySum(rs,r=>r.ms),updated:Math.max(...rs.map(r=>r.updated))}
 }).sort((a,b)=>b.updated-a.updated)
}
function studyTotals(rows){
 let completed=rows.filter(r=>r.done),sessions=studySessions(rows),full=sessions.filter(x=>x.complete)
 let score=rows.map(studyAccuracy),days=studyDays(rows,30)
 return {active:studySum(rows,r=>r.ms),pause:studySum(rows,r=>r.pause),over:studySum(rows,r=>Math.max(0,r.ms-dur[r.b]*60000)),completed:completed.length,extras:rows.filter(r=>r.extraDone).length,transfers:rows.filter(transferDone).length,hits:studySum(score,a=>a.hits),total:studySum(score,a=>a.total),tries:studySum(score,a=>a.tries),firstHits:studySum(score,a=>a.firstHits),firstTotal:studySum(score,a=>a.firstTotal),week:studySum(days.slice(-7),d=>d.ms),month:studySum(days,d=>d.ms),days,full:full.length,average:full.length?studySum(full,x=>x.ms)/full.length:null,sessions}
}
function studyReport(){
 let rows=analytics.records,t=studyTotals(rows)
 return {format:'FALA Analytics report',version:2,exportedAt:new Date().toISOString(),timeUnit:'milliseconds',targetMinutes:45,review:{due:studyReviewQueue().length,scheduled:Object.keys(analytics.review||{}).length},summary:{...t,sessions:undefined},sessions:t.sessions.map(({i,...x})=>({day:i+1,...x})),activities:rows.map(r=>({day:r.i+1,block:blockNames[r.b],mode:r.mode,date:studyDate(r.updated),activeMs:r.ms,pauseMs:r.pause,targetMs:dur[r.b]*60000,completed:r.done,extraCompleted:r.extraDone,extraType:r.reto?.kind||null,intensiveTasks:r.sprint?.items.filter(x=>x.done).length||0,transferCompleted:transferDone(r),...studyAccuracy(r),exerciseMs:r.fields||{},comparisons:Object.fromEntries(Object.entries(r.answers).filter(([k])=>/^[a-zA-Z0-9_-]{1,40}$/.test(k)).map(([k,v])=>[k,{finalMatch:v.ok,attempts:v.n,firstMatch:v.firstOk??null}]))}))}
}
function studyExport(format='json'){
 let data=studyReport(),content,mime
 if(format==='csv'){
  let q=v=>'"'+String(v??'').replaceAll('"','""')+'"'
  content='\ufeff'+[['Día','Bloque','Modo','Fecha','Tiempo activo (s)','Pausa (s)','Objetivo (s)','Excedente (s)','Completado','Reto completado','Transferencia completada','Aciertos finales','Comparaciones','Intentos','Aciertos iniciales','Primeras respuestas medidas','Campos: segundos aproximados'],...data.activities.map(r=>[r.day,r.block,r.mode,r.date,Math.round(r.activeMs/1000),Math.round(r.pauseMs/1000),r.targetMs/1000,Math.round(Math.max(0,r.activeMs-r.targetMs)/1000),r.completed?'Sí':'No',r.extraCompleted?'Sí':'No',r.transferCompleted?'Sí':'No',r.hits,r.total,r.tries,r.firstHits,r.firstTotal,Object.entries(r.exerciseMs).map(([k,v])=>k+': '+Math.round(v/1000)).join('; ')])].map(row=>row.map(q).join(',')).join('\r\n');mime='text/csv;charset=utf-8'
 }else{content=JSON.stringify(data,null,2);mime='application/json'}
 let a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type:mime}));a.href=url;a.download='FALA-Analytics-'+day()+'.'+format;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function studyHrs(ms){return ms>=3600000?Math.floor(ms/3600000)+' h '+Math.floor(ms%3600000/60000)+' min':studyFmt(ms)}
function reviewModel(r,k){
 let d=classData(r.i),n=Number(k.replace(/^\D+/,''))
 if(k==='transfer'){let t=transferTask(r.i,r.b);return {prompt:t.question,model:t.correct,audio:t.audio,options:t.options}}
 if(/^d\d+$/.test(k)&&r.b===1&&d.drill[n])return {prompt:'Escucha y escribe la frase original.',model:d.drill[n],audio:d.drill[n]}
 if(/^r\d+$/.test(k)&&r.b===2&&d.clues[n])return {prompt:'Traduce al portugués: '+d.clues[n][1],model:d.clues[n][0],audio:null}
 if(/^quiz\d+$/.test(k)&&r.b===5&&quiz[r.i][n]){let [q,opts,key]=quiz[r.i][n];return {prompt:q,model:opts.split('|')[key],audio:null,options:opts.split('|')}}
 return null
}
function studyReviewQueue(now=Date.now()){
 let seen=new Map()
 for(let r of [...analytics.records].sort((a,b)=>a.updated-b.updated))for(let [k,v] of Object.entries(r.answers)){
  if(!reviewModel(r,k))continue
  let id=r.i+'-'+r.b+'-'+k,older=seen.get(id)
  if(!v.ok||v.firstOk===false||v.n>1&&older)seen.set(id,{id,r,k,last:r.updated})
  else if(older)seen.set(id,{id,r,k,last:r.updated})
 }
 return [...seen.values()].filter(x=>!analytics.review?.[x.id]||analytics.review[x.id].due<=now).sort((a,b)=>(analytics.review?.[a.id]?.due||0)-(analytics.review?.[b.id]?.due||0)||b.last-a.last)
}
function reviewSchedule(id,ok,now=Date.now()){
 analytics.review??={};let old=analytics.review[id],step=ok?Math.min(4,(old?.step||0)+1):0,days=[0,1,3,7,14][step]
 analytics.review[id]={step,tries:(old?.tries||0)+1,due:now+(ok?days*86400000:600000)};studySave()
}
function studyReviewView(){
 studyLeave();stopSound();release();document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0)
 let q=studyReviewQueue(),x=q[0]
 A.innerHTML='<header><strong>FALA · Repaso inteligente</strong></header><button onclick="go(2)">Volver a progreso</button><h1>Repasar errores</h1><p>Recuperación espaciada de errores de dictado, frases, cuestionarios y transferencias. La práctica no modifica tus respuestas originales.</p><article id=reviewCard></article>'
 let card=document.getElementById('reviewCard')
 if(!x){card.textContent='No hay errores pendientes para repasar ahora. Regresa después de otra sesión.';return}
 let m=reviewModel(x.r,x.k);card.innerHTML='<small></small><h3></h3>'+(m.audio?'<button id=reviewAudio>Escuchar</button>':'')+(m.options?'<div id=reviewOptions></div>':'<label>Escribe la respuesta<textarea id=reviewInput rows=3 maxlength=1800></textarea></label><button id=reviewCheck class=cta>Comprobar</button>')+'<p role=status id=reviewFeedback></p><button hidden id=reviewNext>Continuar</button>'
 card.querySelector('small').textContent='Día '+(x.r.i+1)+' · '+blockNames[x.r.b]+' · '+q.length+' pendientes';card.querySelector('h3').textContent=m.prompt
 if(m.audio)card.querySelector('#reviewAudio').onclick=()=>say(m.audio)
 let check=(value)=>{if(!value.trim())return;let ok=norm(value)===norm(m.model);reviewSchedule(x.id,ok);card.querySelector('#reviewFeedback').textContent=(ok?'Correcto. Próximo repaso programado.':'Referencia: '+m.model+'. Repetirás este ejercicio en unos diez minutos.');card.querySelectorAll('#reviewOptions button,#reviewInput,#reviewCheck').forEach(b=>b.disabled=true);card.querySelector('#reviewNext').hidden=false}
 if(m.options)m.options.forEach(v=>{let b=document.createElement('button');b.textContent=v;b.onclick=()=>check(v);card.querySelector('#reviewOptions').append(b)})
 else card.querySelector('#reviewCheck').onclick=()=>check(card.querySelector('#reviewInput').value)
 card.querySelector('#reviewNext').onclick=studyReviewView
}
function studySummary(){
 let rows=analytics.records,t=studyTotals(rows),completed=rows.filter(r=>r.done),pct=(a,b)=>b?Math.round(a*100/b)+'%':'—'
 let bars=blockNames.map((name,b)=>{let rs=completed.filter(r=>r.b===b),real=rs.length?studySum(rs,r=>r.ms)/rs.length:0,goal=dur[b]*60000;return '<div class=studyStat><div class=studyStatTop><b>'+name+'</b><small>'+(rs.length?studyFmt(real)+' / '+dur[b]+':00':'Sin medición')+'</small></div><div class=studyTrack><span style="width:'+Math.min(100,real/Math.max(goal,real)*100)+'%"></span><i style="left:'+Math.min(99,goal/Math.max(goal,real)*100)+'%" title="Objetivo"></i></div><small>'+rs.length+' bloques medidos'+(rs.length?' · '+(real<goal?'Por debajo del objetivo':'Objetivo alcanzado'):'')+'</small></div>'}).join('')
 let daily=t.days.slice(-7).map(d=>'<div><small>'+new Date(d.date+'T12:00:00').toLocaleDateString('es-PE',{weekday:'short'})+'</small><b>'+Math.round(d.ms/60000)+'m</b></div>').join('')
 let max=Math.max(45*60000,...t.days.map(d=>d.ms)),month=t.days.map(d=>'<div class=studyDay title="'+d.date+' · '+studyFmt(d.ms)+'" aria-label="'+d.date+' · '+studyFmt(d.ms)+'"><span style="height:'+Math.max(2,d.ms/max*100)+'%;opacity:'+(d.ms?1:.2)+'"></span></div>').join('')
 let sessions=t.sessions.map(x=>'<div class=studyHistory><strong>Día '+(x.i+1)+' · '+x.blocks+'/6 bloques medidos</strong><span>'+(x.complete?studyFmt(x.ms)+' / 45:00 · '+Math.round(x.ms/2700000*100)+'% del objetivo':'Medición parcial · '+studyFmt(x.allMs)+' activo')+'</span><button onclick="go(1,'+x.i+')">Abrir lección</button></div>').join('')
 let history=[...rows].sort((a,b)=>b.updated-a.updated).map(r=>{let a=studyAccuracy(r),ex=Object.entries(r.fields||{}).sort((a,b)=>b[1]-a[1]);return '<div class=studyHistory><strong>Día '+(r.i+1)+' · '+blockNames[r.b]+'</strong><small>'+new Date(r.updated).toLocaleDateString('es-PE')+' · '+(r.done?'Completado':'En curso')+' · '+(r.mode==='exam'?'Examen':'Entrenamiento')+'</small><span>'+studyFmt(r.ms)+' activo / '+dur[r.b]+':00 · '+studyFmt(r.pause)+' pausa'+(a.total?' · '+a.hits+'/'+a.total+' coincidencias · '+a.tries+' intentos':'')+(r.extraDone?' · Reto ✓':'')+'</span>'+(ex.length?'<small>'+ex.length+' campos medidos · '+studyFmt(studySum(ex,x=>x[1]))+' de interacción aproximada</small>':'')+'</div>'}).join('')
 let advice=t.full===0?'Completa los seis bloques de una sesión con el cronómetro para comparar su duración real con la meta de 45 minutos.':t.average<30*60000?'Tus sesiones medidas promedian menos de 30 min. Prioriza los retos adicionales y practica en voz alta antes de avanzar.':t.average>55*60000?'Tus sesiones medidas superan 55 min de media. Revisa los bloques que concentran más tiempo y practica la fluidez sin sacrificar precisión.':'Tu promedio de sesiones medidas está cerca de la meta. Mantén la práctica y revisa las expresiones que exigieron más intentos.'
 return '<article id=analytics><div class=studyStatTop><h2>FALA Analytics</h2><button onclick="studyExport()">Exportar informe</button></div><label><input type=checkbox '+(analytics.intensive?'checked':'')+' onchange="setIntensive(this.checked)"> Modo intensivo para nuevas prácticas de entrenamiento</label><button class=row onclick="studyReviewView()">Repaso inteligente · '+studyReviewQueue().length+' errores pendientes</button><p>Tiempo y precisión registrados en este dispositivo. No se estiman datos de clases anteriores.</p><div class=studyMetrics>'+[['Últimos 7 días',studyHrs(t.week)],['Últimos 30 días',studyHrs(t.month)],['Tiempo activo total',studyHrs(t.active)],['Media por sesión completa',t.average==null?'—':studyFmt(t.average)],['Primera respuesta medida',pct(t.firstHits,t.firstTotal)],['Precisión final registrada',pct(t.hits,t.total)],['Excedentes',studyHrs(t.over)],['Pausas registradas',studyHrs(t.pause)]].map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div><div class=studyAdvice><b>Recomendación de estudio</b><p>'+advice+'</p><small>'+t.full+' sesiones con seis bloques medidos · '+t.extras+' retos completados · '+t.transfers+' transferencias registradas · '+t.tries+' intentos comparados</small></div><h3>Últimos 7 días (minutos)</h3><div class=days>'+daily+'</div><h3>Actividad de los últimos 30 días</h3><div class=studyMonth>'+month+'</div><div class=studyStatTop><small>'+t.days[0].date+'</small><small>'+t.days.at(-1).date+'</small></div><small>'+t.days.filter(d=>d.ms>0).length+' días con tiempo registrado</small><h3>Duración media por bloque completado</h3>'+bars+'<details><summary>Sesiones medidas ('+t.sessions.length+')</summary>'+(sessions||'<p>Sin sesiones medidas todavía.</p>')+'</details><details><summary>Historial de actividades ('+rows.length+')</summary>'+(history||'<p>Sin actividades cronometradas todavía.</p>')+'</details><p><small>La media por sesión usa los últimos seis bloques completados de cada día del curso, sin sumar repeticiones. La precisión incluye coincidencias exactas y cuestionarios, no califica la expresión libre. Los tiempos por campo son aproximados y solo se registran mientras el cronómetro está activo.</small></p><div class=studyStatTop><button onclick="studyExport(&quot;csv&quot;)">Descargar CSV</button><small>El informe JSON o CSV no incluye tus respuestas escritas ni grabaciones.</small></div></article>'
}
setInterval(()=>studyTick(),1000)
document.addEventListener('pointerdown',studyInteract,true)
document.addEventListener('input',studyInteract,true)
document.addEventListener('keydown',studyInteract,true)
document.addEventListener('focusin',studyInteract,true)
document.addEventListener('focusout',studyFieldBlur,true)
document.addEventListener('visibilitychange',()=>{if(document.hidden)studyPause('hidden')})
window.addEventListener('pagehide',()=>studyLeave())

// Internal placement assessment, not a proctored language certification.
const diagnosticSkills=['Escucha','Lectura','Gramática','Vocabulario']
const diagnosticQuestions=[
[0,0,'¿Dónde vive Ana actualmente?',['Recife','Lima','São Paulo'],1,'Ana dice «moro em Lima».'],
[0,19,'¿A qué hora está libre la persona?',['A las cuatro','A las siete','A las dos'],0,'Às quatro: a las cuatro.'],
[0,42,'¿Qué instrucción corrige la persona?',['Girar a la izquierda','Seguir hasta el mercado','Girar a la derecha'],2,'Ela diz «vire à direita».'],
[0,73,'¿Dónde será el encuentro?',['Na unidade central','Na mesma unidade','Na biblioteca'],0,'Se cambia a la unidad central.'],
[0,115,'¿Qué sensación describe la persona?',['Uma dor forte no braço','Tudo parece girar','Falta de sono'],1,'Parece que tudo gira.'],
[0,137,'¿Por qué no se puede generalizar el resultado?',['Faltaram dias de revisão','Os grupos eram iguais','A amostra era pequena'],2,'El tamaño de la muestra limita la generalización.'],
[1,'Ana mora em Lima, mas nasceu em Belém. Trabalha de manhã e estuda depois do almoço.','¿Cuándo estudia Ana?',['De manhã','Depois do almoço','À noite'],1,'Después de almorzar.'],
[1,'AVISO: O atendimento de sexta-feira foi transferido para terça, às 14h. Quem já confirmou não precisa ligar novamente.','¿Qué debe hacer quien ya confirmó?',['Não precisa ligar novamente','Confirmar por telefone','Ir na sexta-feira'],0,'No necesita llamar otra vez.'],
[1,'Embora o ônibus tenha demorado, cheguei a tempo porque saí de casa mais cedo do que de costume.','¿Por qué llegó a tiempo?',['O ônibus foi rápido','A aula começou depois','Saiu mais cedo'],2,'Porque salió de casa antes.'],
[1,'A biblioteca empresta livros por sete dias. A renovação é permitida desde que outro leitor não tenha reservado o exemplar.','¿Cuándo se puede renovar el préstamo?',['Quando ninguém tiver reservado o livro','Somente depois de sete dias','Sempre, mesmo com reserva'],0,'Desde que = siempre que.'],
[1,'O curso não exige experiência prévia. No entanto, recomenda-se que os participantes leiam o material antes da primeira aula.','¿Qué diferencia hace el aviso?',['A leitura é obrigatória','Ler antes é recomendado, não exigido','É preciso ter experiência'],1,'No entanto introduce el contraste; recomienda la lectura.'],
[1,'Os resultados sugerem uma associação entre estudo espaçado e retenção. Contudo, o desenho do estudo não permite afirmar que um fator tenha causado o outro.','¿Qué conclusión está justificada?',['A relação causal foi comprovada','Não houve associação','Há associação, mas não prova de causalidade'],2,'Una asociación no demuestra causa.'],
[2,null,'Completa: Eu ___ do Peru.',['sou','é','está'],0,'Eu sou.'],
[2,null,'Completa: Os alunos estão ___ biblioteca.',['em a','na','no'],1,'Em + a = na.'],
[2,null,'Ontem nós ___ ao mercado.',['vamos','iremos','fomos'],2,'Fomos indica pasado completado.'],
[2,null,'Quando era criança, eu ___ futebol todos os dias.',['jogava','joguei amanhã','jogarei'],0,'El imperfecto expresa hábito en el pasado.'],
[2,null,'Se eu tivesse mais tempo, ___ outra língua.',['estudo','estudaria','estudei'],1,'Condicional: estudaria.'],
[2,null,'É importante que você ___ os dados antes de enviar.',['confere','conferiu','confira'],2,'Subjuntivo después de «é importante que».'],
[3,null,'En un formulario, «sobrenome» significa…',['Apellido','Apodo','Nacionalidad'],0,'No se confunde con apelido.'],
[3,null,'¿Qué significa «Estou com saudade de você»?',['Tengo prisa por verte','Te extraño','Estoy de acuerdo contigo'],1,'Saudade expresa añoranza.'],
[3,null,'«A reunião foi adiada». ¿Qué ocurrió?',['Fue cancelada definitivamente','Empezó antes','Fue pospuesta'],2,'Adiar: posponer.'],
[3,null,'«Ele ficou à vontade durante a entrevista».',['Se sintió cómodo','Se quedó sin voz','Llegó tarde'],0,'À vontade: a gusto.'],
[3,null,'«Vale a pena revisar esse capítulo».',['Es obligatorio revisarlo','Merece la pena revisarlo','No se puede revisar'],1,'Vale a pena expresa que compensa.'],
[3,null,'«O estudo apresenta limitações; ainda assim, traz dados úteis». ¿Qué expresa «ainda assim»?',['Por consiguiente','Anteriormente','Aun así'],2,'Introduce una concesión.']
]
const diagnosticKey='falaDiagnostic1'
let diagnostic={version:1,attempts:[]}
function validDiagnostic(d){return !!(d?.version===1&&Array.isArray(d.attempts)&&d.attempts.length<=50&&d.attempts.every(a=>a&&Number.isSafeInteger(a.start)&&a.start>0&&Number.isSafeInteger(a.finished)&&a.finished>=0&&Array.isArray(a.answers)&&a.answers.length===24&&a.answers.every(x=>x===null||[0,1,2].includes(x))&&(!a.finished||a.answers.every(x=>x!==null))))}
try{let d=JSON.parse(falaStorage.getItem(diagnosticKey));if(validDiagnostic(d))diagnostic=d}catch{}
function diagnosticSave(){try{falaStorage.setItem(diagnosticKey,JSON.stringify(diagnostic))}catch{document.querySelector('#warn').textContent='No se pudo guardar el diagnóstico.'}}
function diagnosticScore(a){let skills=[0,0,0,0];diagnosticQuestions.forEach((q,j)=>{if(a.answers[j]===q[4])skills[q[0]]++});let total=skills.reduce((s,v)=>s+v,0),weak=skills.indexOf(Math.min(...skills)),band=total<=8?0:total<=15?1:total<=20?2:3;if(Math.min(...skills)<=2)band=Math.min(band,1);return {skills,total,weak,band,route:[0,24,48,84][band]}}
const diagnosticBands=['Fundamentos','Consolidación inicial','Práctica intermedia','Desafío de consolidación']
function diagnosticLatest(){return [...diagnostic.attempts].reverse().find(a=>a.finished)}
function diagnosticHome(){
 studyLeave();stopSound();release();clearInterval(examTick)
 document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0)
 let past=diagnosticLatest(),pending=diagnostic.attempts.find(a=>!a.finished)
 A.innerHTML='<header><strong>FALA Academy</strong></header><button onclick="go(0)">Volver al inicio</button><h1>Evaluación diagnóstica</h1><article><h2>Conoce tu punto de partida</h2><p>24 preguntas de escucha, lectura, gramática y vocabulario. Reserva unos 20 minutos y responde sin traductor. No hay límite rígido; el tiempo se registra al terminar.</p><p>El resultado orienta tu ruta de FALA. No equivale a un nivel oficial del MCER ni evalúa tu producción oral.</p><button class=cta onclick="diagnosticBegin()">'+(pending?'Retomar diagnóstico':'Comenzar diagnóstico')+'</button></article>'+(past?'<article><h2>Último resultado</h2>'+diagnosticResultHTML(past)+'<button onclick="diagnosticReview()">Ver respuestas y recomendaciones</button></article>':'')+'<details><summary>Historial ('+diagnostic.attempts.filter(a=>a.finished).length+')</summary>'+diagnostic.attempts.filter(a=>a.finished).reverse().map(a=>'<p>'+new Date(a.finished).toLocaleDateString('es-PE')+' · '+diagnosticScore(a).total+'/24 · '+diagnosticBands[diagnosticScore(a).band]+'</p>').join('')+'</details>'
}
function diagnosticBegin(){
 let a=diagnostic.attempts.find(x=>!x.finished)
 if(!a){if(diagnostic.attempts.length>=50){alert('El historial de diagnósticos está completo. Exporta tu respaldo antes de continuar.');return}a={start:Date.now(),finished:0,answers:Array(24).fill(null)};diagnostic.attempts.push(a);diagnosticSave()}
 let j=a.answers.findIndex(x=>x===null);diagnosticQuestion(a,j<0?23:j)
}
function diagnosticQuestion(a,j){
 stopSound();let q=diagnosticQuestions[j]
 A.innerHTML='<header><strong>Diagnóstico · '+diagnosticSkills[q[0]]+'</strong><small>'+ (j+1)+'/24</small></header><button onclick="diagnosticHome()">Guardar y salir</button><article><progress max=24 value="'+a.answers.filter(x=>x!==null).length+'"></progress><h2 id=diagPrompt></h2><div id=diagContext></div><div id=diagOptions></div><p id=diagNotice role=status></p><div class=line><button id=diagPrev '+(j?'':'disabled')+'>Anterior</button><button class=cta id=diagNext>'+(j===23?'Finalizar':'Siguiente')+'</button></div></article>'
 document.querySelector('#diagPrompt').textContent=q[2];let context=document.querySelector('#diagContext')
 if(q[0]===0){let btn=document.createElement('button');btn.textContent='▶ Escuchar audio';btn.className='cta';btn.onclick=()=>say(classData(q[1]).audio);context.append(btn)}
 else if(q[0]===1){let p=document.createElement('p');p.lang='pt-BR';p.textContent=q[1];context.append(p)}
 q[3].forEach((text,n)=>{let label=document.createElement('label'),radio=document.createElement('input');radio.type='radio';radio.name='diag';radio.checked=a.answers[j]===n;radio.onchange=()=>{a.answers[j]=n;diagnosticSave()};label.append(radio,document.createTextNode(' '+text));document.querySelector('#diagOptions').append(label)})
 document.querySelector('#diagPrev').onclick=()=>diagnosticQuestion(a,j-1)
 document.querySelector('#diagNext').onclick=()=>{if(a.answers[j]===null){document.querySelector('#diagNotice').textContent='Selecciona una respuesta para avanzar.';return}if(j<23){diagnosticQuestion(a,j+1);return}let missing=a.answers.findIndex(x=>x===null);if(missing>=0){diagnosticQuestion(a,missing);return}a.finished=Date.now();diagnosticSave();diagnosticReview()}
 scrollTo(0,0)
}
function diagnosticResultHTML(a){
 let r=diagnosticScore(a)
 return '<h3>'+r.total+'/24 · '+diagnosticBands[r.band]+'</h3><p>Tiempo transcurrido: '+Math.max(0,Math.round((a.finished-a.start)/60000))+' min (incluye interrupciones).</p><p>Área prioritaria: '+diagnosticSkills[r.weak]+'.</p>'+r.skills.map((v,j)=>'<div class=studyStat><b>'+diagnosticSkills[j]+' · '+v+'/6</b><progress max=6 value="'+v+'"></progress></div>').join('')+'<p>Ruta sugerida: semana '+(Math.floor(r.route/6)+1)+' · '+units[Math.floor(r.route/6)]+'. Es una recomendación; puedes estudiar las semanas anteriores y no se marcan como completadas.</p><p>'+['Refuerza la comprensión con el laboratorio de audio; escucha primero sin leer.','Lee una historia breve y recupera su idea principal sin traducir palabra por palabra.','Practica las guías de gramática y produce frases sin opciones.','Usa el repaso de memoria para recuperar expresiones antes de consultar la traducción.'][r.weak]+'</p><button onclick="go(1,'+r.route+')">Abrir ruta recomendada</button> <button onclick="go('+[5,11,8,4][r.weak]+','+([0,2].includes(r.weak)?Math.floor(r.route/6):-1)+')">Practicar área prioritaria</button>'
}
function diagnosticReview(){
 stopSound();let a=diagnosticLatest();if(!a)return diagnosticHome()
 A.innerHTML='<header><strong>Resultado del diagnóstico</strong></header><button onclick="diagnosticHome()">Volver</button><h1>Tu plan recomendado</h1><article>'+diagnosticResultHTML(a)+'</article><article><h2>Retroalimentación por pregunta</h2><div id=diagFeedback></div></article>'
 let box=document.querySelector('#diagFeedback')
 diagnosticQuestions.forEach((q,j)=>{let card=document.createElement('details');card.innerHTML='<summary></summary><p></p><p></p><p></p>';card.querySelector('summary').textContent=(a.answers[j]===q[4]?'Correcta · ':'Revisar · ')+q[2];let p=card.querySelectorAll('p');p[0].textContent='Tu respuesta: '+q[3][a.answers[j]];p[1].textContent='Respuesta: '+q[3][q[4]];p[2].textContent=q[5];if(q[0]===0){let btn=document.createElement('button');btn.textContent='Escuchar nuevamente';btn.onclick=()=>say(classData(q[1]).audio);card.append(btn)}box.append(card)})
 scrollTo(0,0)
}

// Versioned periodic checkpoint bank. Scores are formative, not CEFR estimates.
const checkpointKey='falaCheckpoints1',checkpointWeeks=[6,13,20,26]
const checkpointBank=[
[
[0,1,'¿Qué toma el abuelo?',['Chá','Café','Suco'],0,'Meu avô toma chá.'],
[0,3,'¿Dónde trabaja la hermana?',['No Brasil','Em Lima','Em Recife'],1,'Minha irmã trabalha em Lima.'],
[0,26,'¿Cómo vuelve de la facultad?',['De ônibus','De carro','A pé'],2,'Volto a pé.'],
[1,'O mercado abre às oito. Aos domingos, fecha ao meio-dia.','¿Cuándo cierra el domingo?',['Ao meio-dia','Às oito','À noite'],0,'Meio-dia es mediodía.'],
[1,'Bruno mora perto da escola, mas trabalha longe de casa.','¿Qué está cerca de su casa?',['O trabalho','A escola','O aeroporto'],1,'Perto: cerca.'],
[1,'Hoje não tenho aula. Vou estudar em casa e depois visitar minha avó.','¿Qué hará después de estudiar?',['Ir à aula','Trabalhar','Visitar a avó'],2,'Depois introduce la actividad posterior.'],
[2,null,'Nós ___ brasileiros.',['somos','sou','são'],0,'Nós somos.'],
[2,null,'Ela vai ___ mercado.',['na','ao','em o'],1,'A + o = ao.'],
[2,null,'___ duas cadeiras na sala.',['É','Está','Há'],2,'Há expresa existencia.'],
[3,null,'¿Qué significa «amanhã»?',['Mañana','Ayer','Ahora'],0,'Amanhã indica el día siguiente.'],
[3,null,'«A chave da casa» es…',['La puerta de la casa','La llave de la casa','El techo de la casa'],1,'Chave: llave.'],
[3,null,'¿Qué significa «a pé»?',['En autobús','En bicicleta','A pie'],2,'Ir a pé: caminar.']
],
[
[0,32,'¿Dónde queda el cuarto menor?',['Ao lado da cozinha','Perto da porta','Longe da cozinha'],0,'O menor fica ao lado dela.'],
[0,38,'¿Cuánto cuesta el jugo?',['Seis reais','Oito reais','Dez reais'],1,'Custa oito reais.'],
[0,65,'¿Cuándo acuerdan la visita?',['Terça à noite','Amanhã','Quinta de manhã'],2,'Que tal quinta de manhã?'],
[1,'O restaurante estava cheio, por isso pedimos comida para levar.','¿Por qué pidieron comida para llevar?',['O restaurante estava cheio','A comida acabou','Era tarde'],0,'Por isso indica consecuencia.'],
[1,'A farmácia fecha às sete, mas hoje vai fechar meia hora antes.','¿A qué hora cierra hoy?',['Às sete e meia','Às seis e meia','Às seis'],1,'Media hora antes de las siete.'],
[1,'Se chover, vamos ficar em casa. Caso contrário, iremos ao parque.','¿Qué ocurrirá si no llueve?',['Vamos estudar','Vamos ficar em casa','Iremos ao parque'],2,'Caso contrário: de lo contrario.'],
[2,null,'Ontem ela ___ a encomenda.',['recebeu','recebe','receberá'],0,'Recebeu: pretérito perfecto.'],
[2,null,'Eu ___ quando você ligou.',['estudo','estava estudando','estudarei'],1,'Acción en curso en el pasado.'],
[2,null,'Vamos conversar ___ da aula.',['desde a','por causa','depois'],2,'Depois da aula.'],
[3,null,'«Remarcar a visita» significa…',['Cambiar la fecha de la visita','Cancelar para siempre','Confirmar sin cambios'],0,'Remarcar: reprogramar.'],
[3,null,'¿Qué es «troco» en una compra?',['El precio','El cambio o vuelto','La factura'],1,'Troco: dinero devuelto.'],
[3,null,'«Está lotado» significa…',['Está cerrado','Está vacío','Está lleno'],2,'Lotado: lleno.']
],
[
[0,78,'¿Cuánto tarda la declaración?',['Dois dias úteis','Uma semana','Um mês'],0,'Fica pronto em dois dias úteis.'],
[0,90,'¿Por qué prefiere el primer programa?',['É mais barato','Oferece mais prática','Tem horário fixo'],1,'Oferece mais prática.'],
[0,118,'¿Había sentido esto antes?',['Sim, muitas vezes','Sim, ontem','Não, foi a primeira vez'],2,'Foi a primeira vez.'],
[1,'Apesar de ter pouco tempo, Larissa concluiu o relatório antes do prazo.','¿Qué logró a pesar de la dificultad?',['Terminou antes do prazo','Pediu mais tempo','Desistiu do relatório'],0,'Apesar de introduce concesión.'],
[1,'A inscrição será confirmada somente após o envio do comprovante.','¿Qué condición se exige?',['Pagar na chegada','Enviar o comprovante','Ligar para a secretaria'],1,'Somente após: únicamente después.'],
[1,'A proposta foi aceita, desde que as despesas sejam reduzidas.','¿Qué condición se estableció?',['Aumentar as despesas','Mudar a proposta','Reduzir as despesas'],2,'Desde que expresa condición.'],
[2,null,'Espero que eles ___ cedo.',['cheguem','chegaram','chegam'],0,'Espero que exige subjuntivo.'],
[2,null,'Se eu soubesse a resposta, ___.',['respondo','responderia','responderei'],1,'Hipótesis: condicional.'],
[2,null,'O documento foi ___ ontem.',['enviar','enviando','enviado'],2,'Participio en voz pasiva.'],
[3,null,'«Prazo» significa…',['Plazo','Precio','Pretexto'],0,'Prazo: límite temporal.'],
[3,null,'«Comprovante» es…',['Una promesa','Un comprobante','Un contrato'],1,'Documento que demuestra algo.'],
[3,null,'«Ainda não» significa…',['Nunca','Ya','Todavía no'],2,'Ainda não indica que sigue pendiente.']
],
[
[0,132,'¿Quién recordó más palabras?',['Quem revisou em dias diferentes','Quem não revisou','Quem revisou uma vez'],0,'O grupo que revisou em dias diferentes.'],
[0,150,'¿Qué puede hacer ahora?',['Traduzir tudo','Conversar sem roteiro','Escrever sem ler'],1,'Consigo conversar sem seguir um roteiro.'],
[0,90,'¿Cómo se comparan los horarios?',['O segundo é menos flexível','O primeiro é fixo','São igualmente flexíveis'],2,'Tão flexível quanto.'],
[1,'O levantamento indica melhora geral, embora alguns participantes não tenham concluído todas as etapas.','¿Qué matiz aporta el texto?',['Nem todos concluíram as etapas','Todos concluíram','Não houve melhora'],0,'Embora introduce una reserva.'],
[1,'A medida poderá ser revista caso os custos superem a previsão inicial.','¿Cuándo se reconsiderará?',['Quando os custos caírem','Se os custos excederem a previsão','Após um ano'],1,'Caso introduce una condición.'],
[1,'Os dados são promissores; contudo, ainda não sustentam uma conclusão definitiva.','¿Cuál es la conclusión prudente?',['O resultado é definitivo','Os dados são inúteis','Ainda é cedo para uma conclusão definitiva'],2,'Contudo: sin embargo.'],
[2,null,'Quando você ___ o resultado, avise-me.',['souber','soube','sabe'],0,'Futuro de subjuntivo.'],
[2,null,'Se tivéssemos saído cedo, ___ a tempo.',['chegamos','teríamos chegado','chegaremos'],1,'Condicional compuesto.'],
[2,null,'Por mais que ele ___, não conseguirá sozinho.',['tentou','tenta','tente'],2,'Por mais que: subjuntivo.'],
[3,null,'«Ressalva» significa…',['Reserva o salvedad','Recompensa','Reunión'],0,'Ressalva: excepción o reserva.'],
[3,null,'«Em vez de» significa…',['Además de','En lugar de','A pesar de'],1,'Introduce sustitución.'],
[3,null,'«A fim de» expresa…',['Causa','Contraste','Finalidad'],2,'A fim de: con el fin de.']
]]
// Fixed option permutations keep answers stable across reloads and avoid an obvious sequence.
const checkpointOrder=[2,0,0,1,2,1,1,0,2,2,1,0]
checkpointBank.forEach((form,f)=>form.forEach((q,j)=>{let shift=checkpointOrder[(j+f*3)%12],opts=q[3];q[3]=opts.slice(shift).concat(opts.slice(0,shift));q[4]=(q[4]-shift+3)%3}))
let checkpoints={version:1,attempts:[],review:{},days:5}
function validCheckpoints(x){
 return !!(x?.version===1&&Number.isInteger(x.days)&&x.days>=1&&x.days<=7&&Array.isArray(x.attempts)&&x.attempts.length<=100&&x.attempts.every(a=>a&&Number.isInteger(a.form)&&a.form>=0&&a.form<4&&Number.isSafeInteger(a.start)&&a.start>0&&Number.isSafeInteger(a.end)&&a.end>=0&&(!a.end||a.end>=a.start)&&Array.isArray(a.answers)&&a.answers.length===12&&a.answers.every(v=>v===null||[0,1,2].includes(v))&&(!a.end||a.answers.every(v=>v!==null)))&&x.review&&typeof x.review==='object'&&!Array.isArray(x.review)&&Object.entries(x.review).every(([k,v])=>/^[0-3]-(?:[0-9]|1[01])$/.test(k)&&v&&Number.isInteger(v.step)&&v.step>=0&&v.step<=4&&Number.isSafeInteger(v.due)&&v.due>=0))
}
try{let x=JSON.parse(falaStorage.getItem(checkpointKey));if(validCheckpoints(x))checkpoints=x}catch{}
function checkpointSave(){try{falaStorage.setItem(checkpointKey,JSON.stringify(checkpoints))}catch{alert('No se pudo guardar la evaluación en este dispositivo. Exporta un respaldo.')}}
function checkpointScore(a){let skills=[0,0,0,0];checkpointBank[a.form].forEach((q,j)=>{if(q[4]===a.answers[j])skills[q[0]]++});return {skills,total:skills.reduce((s,v)=>s+v,0),weak:skills.indexOf(Math.min(...skills))}}
function checkpointHistory(form){return checkpoints.attempts.filter(a=>a.form===form&&a.end).sort((a,b)=>b.end-a.end)}
function checkpointDue(now=Date.now()){let errors=[];for(let f=0;f<4;f++){let a=checkpointHistory(f)[0];if(!a)continue;checkpointBank[f].forEach((q,j)=>{let id=f+'-'+j;if(a.answers[j]!==q[4]&&(!checkpoints.review[id]||checkpoints.review[id].due<=now))errors.push({id,f,j,q})})}return errors}
function checkpointRepeat(id,ok,now=Date.now()){let old=checkpoints.review[id],step=ok?Math.min(4,(old?.step||0)+1):0;checkpoints.review[id]={step,due:now+(ok?[0,1,3,7,14][step]*86400000:600000)};checkpointSave()}
function planAdvice(){
 let next=titles.findIndex((_,i)=>!done(i)),n=titles.filter((_,i)=>done(i)).length,form=checkpointWeeks.findIndex(w=>next>=0&&w*6>next);if(form<0)form=3
 let latest=[...checkpoints.attempts].filter(a=>a.end).sort((a,b)=>b.end-a.end)[0],diag=diagnosticLatest(),weak=latest&&(!diag||latest.end>=diag.finished)?checkpointScore(latest).weak:diag?diagnosticScore(diag).weak:null,errors=checkpointDue().length+studyReviewQueue().length
 let totals=studyTotals(analytics.records),recent=totals.days.slice(-7).filter(d=>d.ms>0).length
 return {next,n,form,weak,errors,recent,days:checkpoints.days,minutes:checkpoints.days*45,reinforce:!!(errors||latest&&checkpointScore(latest).total<9)}
}
function checkpointHome(){
 studyLeave();stopSound();release();clearInterval(examTick);document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0)
 let p=planAdvice(),labels=['Laboratorio de escucha','Historias de lectura','Guías de gramática','Tarjetas de vocabulario'],links=['go(5,0)','go(11)','go(8)','go(4)']
 A.innerHTML='<header><strong>FALA Academy · Evaluaciones</strong></header><button onclick="go(0)">Volver al inicio</button><h1>Mi plan y evaluaciones</h1><article><h2>Plan de los próximos 7 días</h2><p>'+p.n+'/156 sesiones completas · '+p.recent+' días con tiempo medido en los últimos 7 días.</p><label>Días de estudio por semana <select id=planDays>'+Array.from({length:7},(_,i)=>'<option value="'+(i+1)+'" '+(i+1===p.days?'selected':'')+'>'+(i+1)+'</option>').join('')+'</select></label><p>Objetivo: '+p.minutes+' minutos semanales, '+p.days+' sesiones de 45 minutos. Los repasos sugeridos son adicionales y no sustituyen los seis bloques.</p>'+(p.next>=0?'<button class=cta onclick="go(1,'+p.next+')">Continuar día '+(p.next+1)+'</button>':'<p>Has completado las 156 sesiones.</p>')+(p.weak!==null?'<p>Área prioritaria: '+diagnosticSkills[p.weak]+' (según tu evaluación más reciente).</p><button onclick="'+links[p.weak]+'">'+labels[p.weak]+'</button>':'<p>Realiza el diagnóstico o un control para conocer tu área prioritaria.</p>')+'<p>'+p.errors+' errores pendientes de refuerzo. '+(p.reinforce?'Reserva 10 minutos adicionales para recuperarlos antes de un nuevo control.':'Mantén tu ritmo y revisa periódicamente.')+'</p><button onclick="languageHome()">Entrenar gramática y vocabulario</button> <button onclick="recallHome()">Repaso acumulativo</button> <button onclick="qualityHome()">Ver plan adaptativo y evolución</button> <button onclick="oralHome()">Practicar conversación y pronunciación</button> <button onclick="checkpointReview()">Repaso de controles ('+checkpointDue().length+')</button> <button onclick="studyReviewView()">Repaso de lecciones</button></article><h2>Controles periódicos</h2><p>12 preguntas por control, 3 por habilidad. Disponibles desde el inicio como práctica; se recomiendan al terminar la semana indicada. Los resultados no certifican un nivel oficial ni evalúan expresión oral o escrita.</p>'+checkpointWeeks.map((w,f)=>{let h=checkpointHistory(f),pending=checkpoints.attempts.find(a=>a.form===f&&!a.end),covered=Array.from({length:w*6},(_,i)=>done(i)).filter(Boolean).length===w*6;return '<article><h3>Semana '+w+' · Control '+(f+1)+'</h3><p>'+(covered?'Tramo recomendado completado':'Aún hay lecciones anteriores pendientes')+(f===p.form?' · Próximo tramo sugerido':'')+'</p>'+(h.length?'<p>Último resultado: '+checkpointScore(h[0]).total+'/12 · '+new Date(h[0].end).toLocaleDateString('es-PE')+'</p><button onclick="checkpointResult('+f+')">Resultados e historial</button> ':'')+'<button class=cta onclick="checkpointBegin('+f+')">'+(pending?'Retomar':h.length?'Repetir control':'Comenzar control')+'</button></article>'}).join('')
 document.querySelector('#planDays').onchange=e=>{checkpoints.days=Number(e.target.value);checkpointSave();checkpointHome()}
}
function checkpointBegin(f){let a=checkpoints.attempts.find(x=>x.form===f&&!x.end);if(!a){if(checkpoints.attempts.length>=100){alert('Límite de historial de controles alcanzado.');return}a={form:f,start:Date.now(),end:0,answers:Array(12).fill(null)};checkpoints.attempts.push(a);checkpointSave()}let j=a.answers.indexOf(null);checkpointQuestion(a,j<0?11:j)}
function checkpointPrompt(q,box){let h=document.createElement('h2');h.textContent=q[2];box.append(h);if(q[0]===0){let b=document.createElement('button');b.textContent='Escuchar audio';b.onclick=()=>say(classData(q[1]).audio);box.append(b)}else if(q[0]===1){let p=document.createElement('p');p.lang='pt-BR';p.textContent=q[1];box.append(p)}}
function checkpointQuestion(a,j){
 stopSound();let q=checkpointBank[a.form][j]
 A.innerHTML='<header><strong>Control '+(a.form+1)+' · '+diagnosticSkills[q[0]]+'</strong><small>'+(j+1)+'/12</small></header><button onclick="checkpointHome()">Guardar y salir</button><article><progress max=12 value="'+a.answers.filter(v=>v!==null).length+'"></progress><div id=cpPrompt></div><div id=cpOptions></div><p id=cpNotice role=status></p><div class=line><button id=cpPrev '+(j?'':'disabled')+'>Anterior</button><button id=cpNext class=cta>'+(j===11?'Finalizar':'Siguiente')+'</button></div></article>'
 checkpointPrompt(q,document.querySelector('#cpPrompt'))
 q[3].forEach((v,i)=>{let l=document.createElement('label'),r=document.createElement('input');r.type='radio';r.name='checkpoint';r.checked=a.answers[j]===i;r.onchange=()=>{a.answers[j]=i;checkpointSave()};l.append(r,document.createTextNode(' '+v));document.querySelector('#cpOptions').append(l)})
 document.querySelector('#cpPrev').onclick=()=>checkpointQuestion(a,j-1);document.querySelector('#cpNext').onclick=()=>{if(a.answers[j]===null){document.querySelector('#cpNotice').textContent='Selecciona una respuesta.';return}if(j<11)return checkpointQuestion(a,j+1);let m=a.answers.indexOf(null);if(m>=0)return checkpointQuestion(a,m);a.end=Date.now();for(let k=0;k<12;k++)if(a.answers[k]!==checkpointBank[a.form][k][4])delete checkpoints.review[a.form+'-'+k];checkpointSave();checkpointResult(a.form)};scrollTo(0,0)
}
function checkpointResult(f){
 stopSound();let h=checkpointHistory(f),a=h[0];if(!a)return checkpointHome();let s=checkpointScore(a),prev=h[1]?checkpointScore(h[1]).total:null
 A.innerHTML='<header><strong>Resultado · Control '+(f+1)+'</strong></header><button onclick="checkpointHome()">Volver al plan</button><h1>'+s.total+'/12</h1><article><p>Tiempo transcurrido: '+Math.round((a.end-a.start)/60000)+' min, incluidas pausas.</p>'+s.skills.map((v,i)=>'<div class=studyStat><b>'+diagnosticSkills[i]+' · '+v+'/3</b><progress max=3 value="'+v+'"></progress></div>').join('')+'<p>'+(prev===null?'Primer intento.':'Respecto al intento anterior del mismo control: '+(s.total-prev>0?'+':'')+(s.total-prev)+' respuestas. La familiaridad con las preguntas puede influir.')+'</p><button onclick="checkpointReview()">Practicar errores pendientes</button></article><article><h2>Historial del mismo control</h2>'+h.map(x=>'<p>'+new Date(x.end).toLocaleString('es-PE')+' · '+checkpointScore(x).total+'/12</p>').join('')+'</article><article><h2>Respuestas y explicación</h2><div id=cpFeedback></div></article>'
 checkpointBank[f].forEach((q,j)=>{let d=document.createElement('details'),sum=document.createElement('summary');sum.textContent=(a.answers[j]===q[4]?'Correcta · ':'Revisar · ')+q[2];d.append(sum);if(q[0]===1){let ctx=document.createElement('p');ctx.textContent=q[1];d.append(ctx)}let p=document.createElement('p');p.textContent='Tu respuesta: '+q[3][a.answers[j]]+'. Referencia: '+q[3][q[4]]+'. '+q[5];d.append(p);if(q[0]===0){let b=document.createElement('button');b.textContent='Escuchar nuevamente';b.onclick=()=>say(classData(q[1]).audio);d.append(b)}document.querySelector('#cpFeedback').append(d)});scrollTo(0,0)
}
function checkpointReview(){
 stopSound();let due=checkpointDue(),x=due[0];A.innerHTML='<header><strong>Refuerzo de controles</strong></header><button onclick="checkpointHome()">Volver al plan</button><h1>'+due.length+' pendientes</h1><article id=cpReview></article>';let box=document.querySelector('#cpReview');if(!x){box.textContent='No hay errores de controles pendientes ahora.';return}checkpointPrompt(x.q,box);let options=document.createElement('div'),feedback=document.createElement('p');feedback.setAttribute('role','status');let next=document.createElement('button');next.textContent='Continuar';next.hidden=true;next.onclick=checkpointReview;box.append(options,feedback,next);x.q[3].forEach((v,i)=>{let b=document.createElement('button');b.textContent=v;b.onclick=()=>{let ok=i===x.q[4];checkpointRepeat(x.id,ok);feedback.textContent=(ok?'Correcto. ':'Referencia: '+x.q[3][x.q[4]]+'. ')+x.q[5]+(ok?' Próximo repaso programado.':' Vuelve en 10 minutos.');options.querySelectorAll('button').forEach(e=>e.disabled=true);next.hidden=false};options.append(b)})
}

// Oral practice uses local microphone playback, explicit timing and self-assessment.
// No raw recordings or speech transcripts are uploaded by FALA.
const oralKey='falaOral1'
const oralScenes=[
['Presentarte y conocer a alguien','cotidiano','Fundamentos',[
['Oi, tudo bem? Como você se chama?','Di tu nombre ficticio, saluda y devuelve la pregunta.','Oi, tudo bem! Eu me chamo Daniel. E você?','Saludo y nombre · pregunta recíproca'],
['De onde você é?','Di país de origen y ciudad de residencia.','Sou do Peru, mas moro em Lima.','Origen y residencia'],
['O que você estuda?','Explica qué estudias y por qué te interesa aprender portugués.','Estudo medicina e quero aprender português para conversar com pessoas do Brasil.','Estudio y motivación']
],['¿Qué pregunta «De onde você é?»?',['Tu origen','Tu edad','Tu residencia actual'],0]],
['Pedir en una cafetería','cotidiano','Fundamentos',[
['Você quer um café?','Rechaza amablemente el café y solicita otra bebida.','Não, obrigado. Queria um suco, por favor.','Rechazo cortés y pedido'],
['Acabou o suco de laranja. Pode ser de manga?','Acepta o propone otra opción.','Pode ser de manga, sim.','Respuesta coherente'],
['Posso trazer mais alguma coisa?','Pide pan y pregunta cuánto cuesta.','Um pão, por favor. Quanto custa?','Pedido adicional y precio']
],['«Acabou» indica…',['Está en oferta','Se terminó','Está caliente'],1]],
['Orientarte en la ciudad','cotidiano','Fundamentos',[
['Como posso ajudar?','Pregunta por la estación y explica que no conoces la zona.','Como chego à estação? Não conheço bem esta região.','Pregunta y contexto'],
['Siga em frente e vire à direita no sinal.','Repite la indicación para confirmar y pregunta si queda lejos.','Então sigo em frente e viro à direita no sinal. Fica longe?','Dirección y confirmación'],
['Fica em frente ao mercado.','Agradece y confirma el punto de referencia.','Muito obrigado. Em frente ao mercado, certo?','Referencia y cortesía']
],['«Vire à direita» significa…',['Gira a la izquierda','Sigue recto','Gira a la derecha'],2]],
['Reprogramar una cita','cotidiano','Consolidación',[
['Você pode vir amanhã às oito?','Explica que tienes clase y ofrece otro horario.','Amanhã às oito tenho aula. Posso ir à tarde?','Impedimento y alternativa'],
['À tarde não temos horário. E na quinta?','Acepta la fecha y pregunta la hora.','Na quinta posso. Qual é o horário disponível?','Fecha y pregunta'],
['Temos um horário às dez.','Confirma, repitiendo día y hora.','Combinado, quinta-feira às dez. Obrigado!','Confirmación exacta']
],['«Na quinta» se refiere a…',['Jueves','Viernes','Quinto mes'],0]],
['Resolver un problema en el alojamiento','cotidiano','Consolidación',[
['O que aconteceu com o quarto?','Explica que no hay agua caliente desde ayer.','Desde ontem não há água quente no quarto.','Problema y tiempo'],
['Vou pedir que alguém verifique.','Pregunta cuándo irá la persona y si debes estar presente.','Quando a pessoa virá? Preciso estar no quarto?','Dos preguntas pertinentes'],
['Pode ser às cinco?','Negocia otra hora y confirma el acuerdo.','Às cinco estarei fora. Pode ser às seis?','Alternativa y cortesía']
],['«Vou pedir que alguém verifique» expresa…',['Una negativa','Una acción futura','Una acción pasada'],1]],
['Entrevista de estudios','cotidiano','Intermedio',[
['Por que escolheu este curso?','Explica tu motivación y da un ejemplo ficticio.','Escolhi o curso porque gosto de aprender na prática. Por exemplo, participei de um projeto acadêmico.','Motivación y ejemplo'],
['Qual foi a maior dificuldade?','Narra una dificultad pasada y lo que hiciste.','No início, eu tinha dificuldade para organizar o tempo. Passei a usar um planejamento semanal.','Dificultad y respuesta'],
['Como você pretende melhorar?','Explica dos acciones concretas futuras.','Pretendo praticar todos os dias e pedir feedback aos colegas.','Dos acciones futuras']
],['«No início» establece…',['Una condición','Una comparación','Un momento anterior'],2]],
['Recepción hospitalaria','clínico','Fundamentos',[
['Bom dia, vim para uma consulta.','Saluda, pregunta el nombre ficticio y si tiene cita.','Bom dia. Qual é o seu nome? Você tem consulta marcada?','Identificación ficticia y cita'],
['Tenho consulta às nove, mas não sei onde fica a sala.','Da una indicación ficticia usando segundo piso.','A sala fica no segundo andar. Pode subir pela escada.','Ubicación y orientación'],
['Obrigado. Preciso levar algum documento?','Indica que consultará con recepción sin inventar requisitos.','Vou confirmar quais documentos a recepção solicita.','Reconoce información pendiente']
],['«Consulta marcada» significa…',['Cita programada','Consulta cancelada','Consulta sin horario'],0]],
['Entrevista: motivo de consulta','clínico','Consolidación',[
['Desde ontem estou me sentindo mal.','Pregunta qué siente y cuándo comenzó exactamente.','O que você está sentindo? Quando começou exatamente?','Síntoma y comienzo'],
['Estou com uma dor aqui no braço.','Pregunta cuál brazo y cómo describe la sensación.','Em qual braço? Como você descreveria essa dor?','Localización y descripción'],
['É no braço esquerdo, parece uma pressão.','Reformula el relato sin extraer conclusiones clínicas.','Entendi: você relata uma sensação de pressão no braço esquerdo desde ontem. É isso?','Reformulación fiel']
],['«Parece uma pressão» describe…',['Un diagnóstico confirmado','Una sensación reportada','Una medicación'],1]],
['Comunicación con el acompañante','clínico','Consolidación',[
['Ela não está se lembrando de tudo.','Pregunta qué observó el acompañante y desde cuándo.','O que você observou? Desde quando percebeu isso?','Fuente y tiempo'],
['Hoje de manhã ela estava muito distraída.','Confirma que es una observación del acompañante.','Entendi. Você observou que ela estava distraída hoje de manhã, certo?','Atribución y confirmación'],
['Não sei se isso aconteceu ontem.','Expresa incertidumbre sin completar información faltante.','Certo. Ainda não temos essa informação sobre ontem.','Reconoce dato no confirmado']
],['«Não sei se» expresa…',['Certeza','Orden','Incertidumbre'],2]],
['Pase de información al equipo','clínico','Intermedio',[
['Pode resumir o relato que recebeu?','Resume ficticiamente: persona refiere cansancio desde el lunes.','A pessoa relata cansaço desde segunda-feira.','Síntoma y tiempo atribuidos'],
['Ela informou como está dormindo?','Di que ese dato no fue informado.','Não. Esse dado não foi informado.','No inventa datos'],
['O que ainda precisamos esclarecer?','Enumera dos preguntas sobre el relato, sin recomendar tratamiento.','Precisamos esclarecer quando ocorre o cansaço e como a pessoa está dormindo.','Dos datos por aclarar']
],['«Esse dado não foi informado» significa…',['El dato no fue comunicado','El dato es normal','El dato es falso'],0]],
['Consentimiento y comunicación clara','clínico','Intermedio',[
['Não entendi o que você explicou.','Reconoce la duda y ofrece una explicación más sencilla.','Claro, vou explicar novamente com palavras mais simples.','Respeto y lenguaje sencillo'],
['Posso fazer uma pergunta antes?','Invita a preguntar sin presionar.','Com certeza. Fique à vontade para perguntar.','Apertura a preguntas'],
['Ainda tenho dúvidas.','Reconoce la duda y ofrece tiempo para aclararla con el equipo.','Entendo. Podemos conversar com a equipe e esclarecer suas dúvidas antes de continuar.','Respeta la autonomía']
],['«Fique à vontade» significa…',['Apúrate','Siéntete con libertad','Retírate'],1]],
['Entrevista académica médica','clínico','Intermedio',[
['Por que você se interessa por esta área?','Expresa interés profesional con un ejemplo ficticio.','Tenho interesse pela área porque valorizo a comunicação com os pacientes.','Motivación clara'],
['Conte uma situação em que aprendeu com a equipe.','Narra una experiencia ficticia en pasado y qué aprendiste.','Durante uma atividade acadêmica, aprendi a ouvir as dúvidas dos colegas e organizar melhor as informações.','Situación y aprendizaje'],
['Como você lidaria com uma informação que não conhece?','Explica cómo reconocerías el límite y consultarías fuentes o equipo.','Eu reconheceria que não sei a resposta e buscaria orientação da equipe e fontes confiáveis.','Límite y verificación']
],['«Eu reconheceria» indica…',['Una acción habitual pasada','Una orden','Una respuesta hipotética'],2]]
]
const oralPron=[
['Nasales','pão · pau','Pão, por favor. Quero um pão.','Escucha la nasalidad de pão; no añadas una m al final.'],
['Vocal abierta/cerrada','avó · avô','Minha avó toma café. Meu avô toma chá.','Contrasta la vocal abierta de avó y la cerrada de avô.'],
['R suave y fuerte','caro · carro','O carro é caro.','Compara la vibración breve de caro con la erre fuerte de carro.'],
['NH','minha · manhã','Minha irmã trabalha de manhã.','NH suena parecido a la ñ española, sin añadir una vocal.'],
['LH','filha · trabalho','Minha filha vai ao trabalho.','LH se produce cerca del paladar; escucha la diferencia con L.'],
['CH','chá · chave','Onde está a chave? Quero um chá.','CH suele sonar como sh.'],
['S intervocálica','casa · caça','A casa fica perto da praça.','En casa la s entre vocales suele sonar sonora; ç no.'],
['Ritmo','por favor · pode repetir','Pode repetir a pergunta, por favor?','Practica grupos de palabras, no sílabas aisladas.'],
['Vocales átonas','telefone · estudante','Sou estudante de medicina.','Escucha las vocales finales según la voz de referencia.'],
['Entonación','onde · quando','Onde você mora? Quando você chegou?','Mantén natural la melodía de las preguntas abiertas.']
]
let oral={version:1,attempts:[],pron:{}},oralActive=null,oralTicker=null
function validOral(x){return !!(x?.version===1&&Array.isArray(x.attempts)&&x.attempts.length<=200&&x.attempts.every(a=>a&&Number.isInteger(a.scene)&&a.scene>=0&&a.scene<oralScenes.length&&Number.isSafeInteger(a.start)&&a.start>0&&Number.isSafeInteger(a.end)&&a.end>=0&&(!a.end||a.end>=a.start)&&Array.isArray(a.turns)&&a.turns.length===3&&a.turns.every(t=>t&&Number.isSafeInteger(t.ms)&&t.ms>=0&&t.ms<=86400000&&Array.isArray(t.ratings)&&t.ratings.length===3&&t.ratings.every(v=>v===null||v===0||v===1))&&(a.answer===null||[0,1,2].includes(a.answer))&&(!a.end||a.answer!==null&&a.turns.every(t=>t.ratings.every(v=>v!==null))))&&x.pron&&typeof x.pron==='object'&&!Array.isArray(x.pron)&&Object.entries(x.pron).every(([k,v])=>/^[0-9]$/.test(k)&&v&&Number.isSafeInteger(v.count)&&v.count>=1&&Number.isSafeInteger(v.last)&&v.last>0&&[0,1,2].includes(v.rating)))}
try{let v=JSON.parse(falaStorage.getItem(oralKey));if(validOral(v))oral=v}catch{}
function oralSave(){try{falaStorage.setItem(oralKey,JSON.stringify(oral))}catch{let el=document.querySelector('#oralNotice');if(el)el.textContent='No se pudo guardar; conserva un respaldo.'}}
function oralScore(a){return {self:a.turns.reduce((s,t)=>s+t.ratings.filter(v=>v===1).length,0),ms:a.turns.reduce((s,t)=>s+t.ms,0),correct:a.answer===oralScenes[a.scene][4][2]}}
function oralTimeLabel(ms){return ms<=60000?'Restante '+studyFmt(60000-ms):'Excedente +'+studyFmt(ms-60000)}
function oralTick(now=performance.now()){
 if(!oralActive)return
 let a=oralActive,delta=Math.max(0,Math.min(5000,Math.round(now-a.last)));a.last=now
 if(!document.hidden)a.t.ms=Math.min(86400000,a.t.ms+delta)
 let el=document.getElementById('oralTime');if(el)el.textContent=studyFmt(a.t.ms);let left=document.getElementById('oralRemaining');if(left)left.textContent=oralTimeLabel(a.t.ms)
 if(now-a.saved>=5000){a.saved=now;oralSave()}
}
function oralPause(){if(!oralActive)return;oralTick();clearInterval(oralTicker);oralTicker=null;oralActive=null;oralSave();let e=document.getElementById('oralTimer');if(e)e.textContent='Iniciar / continuar práctica'}
function oralToggle(t){if(oralActive){oralPause();return}let now=performance.now();oralActive={t,last:now,saved:now};oralTicker=setInterval(oralTick.bind(null),250);let e=document.getElementById('oralTimer');if(e)e.textContent='Pausar práctica'}
document.addEventListener('visibilitychange',()=>{if(document.hidden){oralPause();if(capture?.state==='recording')release()}})
function oralHome(){
 studyLeave();release();stopSound();clearInterval(examTick);document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0)
 let h=oral.attempts.filter(a=>a.end),total=h.reduce((s,a)=>s+oralScore(a).ms,0)
 A.innerHTML='<header><strong>FALA · Expressão oral</strong></header><button onclick="go(0)">Volver al inicio</button><h1>Laboratorio oral</h1><article><h2>Practica, grábate y compara</h2><p>Escucha el interlocutor, responde en voz alta, usa el cronómetro y compara con el modelo. El micrófono es opcional. FALA no sube grabaciones ni calcula una nota automática de pronunciación.</p><p>Las tomas se descartan al cambiar de pantalla, salvo que las descargues. Para audios nuevos se usa la voz del dispositivo si está disponible.</p><p>'+h.length+' prácticas terminadas · '+studyHrs(total)+' de tiempo medido en prácticas completas · '+Object.keys(oral.pron).length+'/10 ejercicios de pronunciación practicados.</p><button class=cta onclick="oralPronHome()">Entrenar pronunciación</button></article><h2>Escenas cotidianas</h2>'+oralSceneList('cotidiano')+'<h2>Portugués clínico y académico</h2><p>Simulaciones ficticias de comunicación. No son instrucciones de diagnóstico, tratamiento ni atención real.</p>'+oralSceneList('clínico')+'<article><h2>Historial</h2>'+h.slice().reverse().map(a=>'<p>'+oralScenes[a.scene][0]+' · '+new Date(a.end).toLocaleDateString('es-PE')+' · '+oralScore(a).self+'/9 autoevaluación · '+(oralScore(a).correct?'Comprensión correcta':'Comprensión por reforzar')+' · '+studyHrs(oralScore(a).ms)+'</p>').join('')+'</article>'
}
function oralSceneList(type){return oralScenes.map((s,i)=>{if(s[1]!==type)return '';let a=oral.attempts.find(a=>a.scene===i&&!a.end),h=oral.attempts.filter(a=>a.scene===i&&a.end);return '<article><h3>'+s[0]+'</h3><p>'+s[2]+' · 3 intervenciones · 1 pregunta de comprensión'+(h.length?' · '+h.length+' intentos completos':'')+'</p><button class=cta onclick="oralBegin('+i+')">'+(a?'Retomar':h.length?'Repetir':'Practicar')+'</button></article>'}).join('')}
function oralBegin(scene){let a=oral.attempts.find(a=>a.scene===scene&&!a.end);if(!a){if(oral.attempts.length>=200){alert('El historial oral alcanzó su límite.');return}a={scene,start:Date.now(),end:0,turns:Array.from({length:3},()=>({ms:0,ratings:[null,null,null]})),answer:null};oral.attempts.push(a);oralSave()}let j=a.turns.findIndex(t=>t.ratings.some(v=>v===null));if(j<0)return oralFinal(a);oralTurn(a,j)}
function oralTurn(a,j){
 release();stopSound();let scene=oralScenes[a.scene],q=scene[3][j],t=a.turns[j]
 A.innerHTML='<header><strong>'+scene[0]+'</strong><small>Turno '+(j+1)+'/3</small></header><button onclick="oralHome()">Guardar y salir</button><article><p lang=pt-BR id=oralPrompt></p><button class=cta id=oralListen>Escuchar interlocutor</button><button id=oralSlow>Más lento</button><h3>Tu misión</h3><p id=oralMission></p><p>Objetivo orientativo: 60 segundos de práctica, incluida la repetición. El cronómetro no mide automáticamente el tiempo de voz.</p><p><strong id=oralTime>'+studyFmt(t.ms)+'</strong> / 1:00 · <span id=oralRemaining>'+oralTimeLabel(t.ms)+'</span></p><button id=oralTimer>Iniciar / continuar práctica</button><p id=oralNotice role=status></p></article>'+recorder+'<article><details><summary>Comparar con una respuesta modelo</summary><p lang=pt-BR id=oralModel></p><button id=oralPlayModel>Escuchar modelo</button><p id=oralCriteria></p></details><h3>Mi autoevaluación</h3><p>Selecciona tu respuesta después de hablar. Estos puntos no son una nota de pronunciación automática.</p><div id=oralRubric></div><button class=cta id=oralNext>'+(j===2?'Ir a comprensión':'Siguiente turno')+'</button></article>'
 document.querySelector('#oralPrompt').textContent=q[0];document.querySelector('#oralMission').textContent=q[1];document.querySelector('#oralModel').textContent=q[2];document.querySelector('#oralCriteria').textContent='Comprueba: '+q[3]
 document.querySelector('#oralListen').onclick=()=>say(q[0]);document.querySelector('#oralSlow').onclick=()=>say(q[0],.75);document.querySelector('#oralPlayModel').onclick=()=>say(q[2]);document.querySelector('#oralTimer').onclick=()=>oralToggle(t)
 ;['Incluí todos los datos de la misión','Mi respuesta fue comprensible al escucharla o revisarla','Pude responder sin leer el modelo primero'].forEach((label,k)=>{let l=document.createElement('label'),s=document.createElement('select');l.append(document.createTextNode(label+' '));for(let [v,text] of [['','Selecciona'],['1','Sí'],['0','Aún no']]){let o=document.createElement('option');o.value=v;o.textContent=text;s.append(o)}s.value=t.ratings[k]===null?'':String(t.ratings[k]);s.onchange=()=>{t.ratings[k]=s.value===''?null:Number(s.value);oralSave()};l.append(s);document.querySelector('#oralRubric').append(l)})
 document.querySelector('#oralNext').onclick=()=>{if(t.ratings.some(v=>v===null)){document.querySelector('#oralNotice').textContent='Completa los tres criterios de autoevaluación.';return}if(j<2)oralTurn(a,j+1);else oralFinal(a)};scrollTo(0,0)
}
function oralFinal(a){
 release();stopSound();let q=oralScenes[a.scene][4]
 A.innerHTML='<header><strong>Comprensión de la escena</strong></header><button onclick="oralHome()">Guardar y salir</button><article><h2 id=oralQ></h2><div id=oralOptions></div><p role=status id=oralAnswer></p><button id=oralFinish class=cta>Finalizar práctica</button></article>'
 document.querySelector('#oralQ').textContent=q[0];q[1].forEach((v,i)=>{let l=document.createElement('label'),r=document.createElement('input');r.type='radio';r.name='oralQ';r.checked=a.answer===i;r.onchange=()=>{a.answer=i;oralSave()};l.append(r,document.createTextNode(' '+v));document.querySelector('#oralOptions').append(l)})
 document.querySelector('#oralFinish').onclick=()=>{if(a.answer===null){document.querySelector('#oralAnswer').textContent='Selecciona una respuesta.';return}a.end=Date.now();oralSave();oralResult(a)};scrollTo(0,0)
}
function oralResult(a){release();stopSound();let s=oralScore(a),q=oralScenes[a.scene][4],prev=oral.attempts.filter(x=>x!==a&&x.scene===a.scene&&x.end).sort((x,y)=>y.end-x.end)[0];A.innerHTML='<header><strong>Resultado de práctica oral</strong></header><button onclick="oralHome()">Volver al laboratorio</button><h1>'+oralScenes[a.scene][0]+'</h1><article><h2>'+s.self+'/9 criterios autoevaluados</h2>'+(prev?'<p>Intento anterior: '+oralScore(prev).self+'/9 criterios autoevaluados · '+studyHrs(oralScore(prev).ms)+' de práctica. No es una comparación objetiva de pronunciación.</p>':'')+'<p>'+studyHrs(s.ms)+' de tiempo de práctica medido, no necesariamente hablando.</p><p>'+(s.correct?'Comprensión: correcta.':'Comprensión: por reforzar.')+'</p><p id=oralRef></p><p>'+(s.self<6?'Repite la escena a ritmo lento y comprueba los datos que faltaron.':'Prueba la escena otra vez cambiando los datos sin leer la referencia.')+'</p><button class=cta onclick="oralBegin('+a.scene+')">Repetir escena</button></article>';document.querySelector('#oralRef').textContent='Respuesta de comprensión: '+q[1][q[2]];scrollTo(0,0)}
function oralPronHome(){release();stopSound();A.innerHTML='<header><strong>Entrenamiento de pronunciación</strong></header><button onclick="oralHome()">Volver al laboratorio</button><h1>Sonidos y ritmo del portugués</h1><p>Escucha, imita, graba y compara. Son orientaciones de portugués brasileño; algunos sonidos varían por región.</p>'+oralPron.map((q,i)=>'<article><h3>'+q[0]+'</h3><p>'+q[1]+'</p><p>'+(oral.pron[i]?'Practicado '+oral.pron[i].count+' veces · '+['Por reforzar','En progreso','Me siento seguro'][oral.pron[i].rating]:'Sin practicar')+'</p><button onclick="oralPronTurn('+i+')">Practicar</button></article>').join('');scrollTo(0,0)}
function oralPronTurn(i){release();stopSound();let q=oralPron[i];A.innerHTML='<header><strong>'+q[0]+'</strong></header><button onclick="oralPronHome()">Volver</button><article><h1 lang=pt-BR>'+q[1]+'</h1><p lang=pt-BR>'+q[2]+'</p><p>'+q[3]+'</p><button id=oralPronPlay class=cta>Escuchar</button><button id=oralPronSlow>Escuchar lento</button><p>Repite tres veces, compara tu toma con el modelo y vuelve a intentar.</p></article>'+recorder+'<article><h3>¿Cómo te sentiste al repetir?</h3><div id=oralPronRate></div></article>';document.querySelector('#oralPronPlay').onclick=()=>say(q[2]);document.querySelector('#oralPronSlow').onclick=()=>say(q[2],.75);['Por reforzar','En progreso','Me siento seguro'].forEach((label,rating)=>{let b=document.createElement('button');b.textContent=label;b.onclick=()=>{oral.pron[i]={count:(oral.pron[i]?.count||0)+1,last:Date.now(),rating};oralSave();oralPronHome()};document.querySelector('#oralPronRate').append(b)});scrollTo(0,0)}

// Recommendations depend on observed performance, not a high or low timer alone.
function qualityModel(rows=analytics.records,now=Date.now(),goal=checkpoints.days,due=checkpointDue(now).length+studyReviewQueue(now).length){
 const days=studyDays(rows,28,new Date(now)),last=days.slice(-7),prior=days.slice(-14,-7),cut=now-28*86400000
 const recent=rows.filter(r=>r.updated>=cut&&r.updated<=now),unique=new Map()
 for(let r of recent.slice().sort((a,b)=>a.updated-b.updated))if(r.done)unique.set(r.i+'-'+r.b,r)
 const measured=[...unique.values()],accuracy=measured.reduce((s,r)=>{let a=studyAccuracy(r);return {hits:s.hits+a.firstHits,total:s.total+a.firstTotal}},{hits:0,total:0})
 const full=studySessions(recent).filter(x=>x.complete),median=values=>{let v=values.slice().sort((a,b)=>a-b),n=v.length;return n?(v[Math.floor((n-1)/2)]+v[Math.floor(n/2)])/2:null}
 const med=median(full.map(x=>x.ms)),pct=accuracy.total>=10?accuracy.hits/accuracy.total:null
 const block=blockNames.map((name,b)=>{let rs=measured.filter(r=>r.b===b),a=rs.map(studyAccuracy),total=studySum(a,v=>v.firstTotal),hits=studySum(a,v=>v.firstHits);return {b,name,n:rs.length,median:median(rs.map(r=>r.ms)),total,hits,goal:dur[b]*60000}})
 const weak=block.filter(b=>b.total>=5).sort((a,b)=>a.hits/a.total-b.hits/b.total)[0]||null
 const active=studySum(last,d=>d.ms),priorActive=studySum(prior,d=>d.ms),activeDays=last.filter(d=>d.ms>0).length,priorDays=prior.filter(d=>d.ms>0).length
 let mode='baseline',why='Aún faltan mediciones suficientes. Completa los bloques a tu ritmo; no aceleres por el cronómetro.'
 if(due>=3||pct!==null&&pct<.7){mode='reinforce';why='Los errores pendientes o las primeras respuestas indican que conviene recuperar contenido antes de añadir más dificultad.'}
 else if(pct!==null&&pct>=.85&&full.length>=2){mode='challenge';why='La precisión inicial y las sesiones medidas permiten probar tareas de transferencia sin saltar contenido.'}
 else if(pct!==null){mode='steady';why='Mantén el ritmo y comprueba las respuestas iniciales. Ajusta la práctica según los bloques que te cuestan.'}
 const short=full.length>=2&&med<.75*2700000,long=full.length>=2&&med>1.25*2700000
 return {mode,why,days,active,priorActive,activeDays,priorDays,goal,due,pct,accuracy,full:full.length,median:med,short,long,weak,block}
}
function qualitySchedule(q,next,goal=checkpoints.days){
 const pending=titles.map((_,i)=>i).filter(i=>i>=next&&!done(i)),review=q.mode==='reinforce'||next<0,days=[]
 for(let i=0;i<goal;i++){
  if(i===0&&review||!pending.length){days.push({kind:'review',minutes:45});continue}
  days.push({kind:q.mode==='challenge'?'challenge':'lesson',day:pending.shift(),minutes:45})
 }
 return days
}
function qualityHome(){
 studyLeave();stopSound();release();clearInterval(examTick);document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0)
 let q=qualityModel(),p=planAdvice(),schedule=qualitySchedule(q,p.next),names={baseline:'Recoger una línea de base',reinforce:'Reforzar antes de aumentar dificultad',steady:'Mantener el ritmo',challenge:'Añadir retos de transferencia'},delta=q.active-q.priorActive
 A.innerHTML='<header><strong>FALA · Calidad de aprendizaje</strong></header><button onclick="go(0)">Volver al inicio</button><h1>Mi evolución y próxima semana</h1><article><h2>'+names[q.mode]+'</h2><p>'+q.why+'</p><div class=studyMetrics><div><small>Últimos 7 días</small><b>'+studyHrs(q.active)+'</b></div><div><small>7 días anteriores</small><b>'+studyHrs(q.priorActive)+'</b></div><div><small>Días de actividad</small><b>'+q.activeDays+'/'+q.goal+'</b></div><div><small>Primera respuesta (28 días)</small><b>'+(q.pct===null?'Muestra insuficiente':Math.round(q.pct*100)+'%')+'</b></div></div><p>Variación de tiempo: '+(delta>0?'+':delta<0?'−':'')+studyHrs(Math.abs(delta))+' · Días anteriores: '+q.priorDays+'. Más tiempo no equivale automáticamente a más aprendizaje.</p><p>Precisión: '+q.accuracy.hits+'/'+q.accuracy.total+' primeras respuestas medidas en bloques completos, último registro por bloque; mínimo 10 para orientar la dificultad.</p><p>Mediana de '+q.full+' sesiones con seis bloques medidos últimos 28 días: '+(q.median===null?'Aún no disponible':studyHrs(q.median))+' de objetivo 45:00.</p>'+(q.short?'<p>Las sesiones medidas son más breves que el objetivo. Usa recuperación sin pistas, producción nueva y escucha repetida en vez de terminar por rapidez.</p>':q.long?'<p>Las sesiones medidas superan el objetivo. Puedes dividir el trabajo en tramos y recuperar el mismo contenido después de una pausa.</p>':'')+(q.weak?'<p>Bloque prioritario según primeras respuestas: '+q.weak.name+' ('+q.weak.hits+'/'+q.weak.total+').</p>':'')+'</article><article><h2>Comparación por bloque</h2><p>Mediana por bloque completo y distinto en los últimos 28 días; el objetivo orienta, no califica.</p>'+q.block.map(b=>'<div class=studyStat><div class=studyStatTop><b>'+b.name+'</b><small>'+b.n+' bloques</small></div><p>'+(b.median===null?'Sin mediciones':studyFmt(b.median)+' / '+studyFmt(b.goal))+' · '+(b.total?b.hits+'/'+b.total+' primeras respuestas':'Sin precisión medida')+'</p><progress max="'+Math.max(b.goal,b.median||0)+'" value="'+(b.median||0)+'"></progress></div>').join('')+'</article><article><h2>Plan sugerido · '+q.goal+' días × 45 minutos</h2><p>Los días son una propuesta a partir de hoy, no fechas obligatorias. Puedes cambiar tu meta desde Plan y controles. El refuerzo no marca nuevas sesiones completas.</p>'+schedule.map((d,i)=>'<div class=studyHistory><strong>Jornada '+(i+1)+' · '+(d.kind==='review'?'Refuerzo':titles[d.day])+'</strong><p>'+(d.kind==='review'?'20 min de errores pendientes o tarjetas · 15 min de escucha/lectura · 10 min de expresión oral.':d.kind==='challenge'?'Seis bloques del día. Haz los retos adicionales cuando estén disponibles, sin saltarte los ejercicios.':'Seis bloques del día, con cronómetro y práctica adicional según resultados.')+'</p>'+(d.kind==='review'?'<button onclick="recallHome()">Repaso acumulativo</button> <button onclick="studyReviewView()">Repaso de lecciones</button> <button onclick="checkpointReview()">Repaso de controles</button> <button onclick="go(4)">Tarjetas</button> <button onclick="oralHome()">Oral</button>':'<button onclick="go(1,'+d.day+')">Abrir sesión '+(d.day+1)+'</button>')+'</div>').join('')+'<button onclick="checkpointHome()">Ajustar días de estudio</button></article>'
}

// Authored daily transfer contexts. Each day has its own practical communication goal.
const transferMissions=[
['Presenta a una persona que acabas de conocer; distingue origen y residencia.','Pide dos bebidas para familiares distintos y confirma quién recibe cada una.','Rechaza una bebida y pide un alimento; practica la nasalidad sin alargar artificialmente las vocales.','Presenta a dos familiares y explica dónde trabajan o viven.','Pide que repitan más despacio y corrige una ciudad entendida por error.','Presenta a otra persona con datos ficticios y formula dos preguntas de seguimiento.'],
['Deletrea un apellido inventado al recepcionista y confirma las letras.','Comunica una extensión telefónica ficticia y pide que la repitan.','Completa una ficha oral con edad, lugar de residencia y profesión inventados.','Dicta un correo ficticio con dominio exemplo.com y corrige una letra.','Confirma un cambio de clase del martes a otro día y hora.','Recibe un aviso de matrícula y transmite sus datos sin inventar información.'],
['Busca a un compañero en un edificio universitario y pregunta en qué piso está.','Describe dónde están tres objetos o personas usando referencias cercanas y lejanas.','Contrasta quién es una persona y dónde está en ese momento.','Interpreta un diálogo en el que alguien busca a una profesora; corrige la ubicación equivocada.','Redacta un aviso breve para que un compañero encuentre la biblioteca.','Reúne toda la información de la escena y explica quién está en cada lugar.'],
['Escucha una propuesta de reunión y anota disponibilidad y día.','Ofrece dos horas alternativas sin cambiar el motivo de la cita.','Formula preguntas con horários e dias da semana y practica las contracciones.','Negocia una cita cuando el otro interlocutor no puede en el primer horario.','Escribe un mensaje confirmando hora, lugar y una alternativa.','Reprograma una reunión ficticia y verifica el acuerdo de ambas personas.'],
['Describe tu rutina de lunes a viernes y diferencia mañana y tarde.','Explica cómo llegas y regresas de la universidad usando dos medios distintos.','Compara una acción habitual con una excepción del fin de semana.','Pregunta a un compañero por su rutina y responde a tres preguntas equivalentes.','Redacta una agenda de un día con horas y transporte.','Resume la rutina de otra persona sin confundir sus horarios con los tuyos.'],
['Busca una habitación cerca de una cocina y pregunta por disponibilidad.','Distingue dos habitaciones por tamaño, ubicación y un servicio incluido.','Describe lo que hay en el alojamiento con há y las contracciones de lugar.','Negocia un alquiler ficticio preguntando qué gastos están incluidos.','Escribe un mensaje al anfitrión sobre una habitación y una duda pendiente.','Compara dos alojamientos y justifica cuál elegirías sin inventar servicios.'],
['Pide una bebida que se ha agotado y acepta una alternativa.','Solicita dos productos con cantidades distintas y confirma los precios.','Formula pedidos corteses con queria y pode ser; contrasta preguntas y respuestas.','Representa una conversación con un cajero que ofrece pagar con otro medio.','Escribe un pedido de comida para llevar y especifica una modificación.','Resuelve un error ficticio en el pedido y verifica el nuevo importe.'],
['Pregunta cómo llegar a una estación desde un punto de referencia.','Describe dos lugares cercanos con em frente, ao lado y perto.','Da instrucciones con siga, vire y atravesse sin confundir direcciones.','Repite una ruta con tus palabras y pregunta si el destino queda lejos.','Redacta indicaciones breves para que un visitante llegue al mercado.','Modifica el punto de partida y propone otra ruta ficticia con tres referencias.'],
['Cuenta qué hiciste ayer antes de una reunión y qué pasó después.','Recapitula un turno académico usando tres verbos en pasado.','Contrasta una acción concluida con un estado o contexto pasado.','Pregunta a un compañero por una pausa y por la hora a la que salió.','Escribe un breve relato cronológico de una jornada ficticia.','Resume dos hechos pasados y un resultado sin alterar el orden.'],
['Compara el barrio donde vivías antes con el actual.','Describe una casa o rutina anterior y explica qué cambió.','Usa el imperfecto para una costumbre y el perfecto para un cambio puntual.','Explica una mudanza y pregunta a un compañero por su experiencia.','Redacta un párrafo sobre antes y ahora con dos contrastes.','Relata un cambio personal ficticio e indica qué costumbre se mantiene.'],
['Explica por qué tus planes de viaje cambiaron.','Ofrece dos fechas alternativas para una visita.','Practica el futuro con vou y las propuestas con que tal.','Negocia una visita sin revelar un horario privado real.','Escribe un mensaje de reprogramación con motivo y horario.','Confirma el nuevo acuerdo y qué harías si vuelve a cambiar.'],
['Escucha un relato de retraso y distingue la causa de la consecuencia.','Enumera hechos en orden y explica quién ayudó al protagonista.','Une dos hechos mediante porque y por isso sin cambiar la relación causal.','Cuenta un retraso ficticio y responde una pregunta sobre lo que ocurrió después.','Redacta una explicación breve y cortés de una demora.','Resume el relato desde la perspectiva de quien recibió el aviso.'],
['Identifica qué cambió en un turno ficticio: fecha, unidad y hora.','Repite los tres datos de un aviso de trabajo y confirma el destino.','Formula preguntas con continua, passou para y agora.','Negocia con un compañero cómo confirmar una modificación de turno.','Escribe un aviso interno ficticio con el horario nuevo y el anterior.','Reenvía un cambio a otra persona y distingue datos confirmados de dudas.'],
['Solicita una declaración en una secretaría ficticia.','Pregunta si falta un formulario y cuándo estará disponible el documento.','Practica solicitudes corteses con poderia, preciso de y agradeço.','Pide aclarar un plazo que no entendiste y confirma días útiles.','Redacta un correo formal para solicitar un comprobante.','Simula una segunda consulta sobre un trámite sin inventar un requisito.'],
['Explica por qué te interesa un curso y para quién está pensado.','Describe dos ventajas de estudiar en grupo y una del estudio individual.','Practica porque, para y precisar de al expresar motivos.','Pregunta a un compañero por sus intereses y reacciona con otra pregunta.','Escribe una breve motivación académica con un ejemplo ficticio.','Compara dos cursos e indica qué información falta antes de decidir.'],
['Identifica preferencias de dos personas y sus razones.','Compara dos programas por precio, práctica y horario.','Formula comparaciones com mais, menos y tão… quanto.','Defiende una elección con dos razones y reconoce una desventaja.','Escribe una recomendación equilibrada para un compañero.','Cambia una condición de la elección y explica si cambiaría tu decisión.'],
['Distingue un mensaje informal de una solicitud formal.','Transforma un saludo de chat en un saludo de correo.','Usa un registro cortés, un verbo modal y una despedida adecuada.','Pregunta por una respuesta pendiente sin sonar imperativo.','Convierte un mensaje corto en correo con asunto ficticio, petición y cierre.','Revisa el correo de modo que se entienda el objetivo sin información innecesaria.'],
['Pregunta dónde se localiza una molestia ficticia y repite el dato.','Distingue izquierda, derecha y una localización imprecisa.','Formula preguntas abiertas sin proponer síntomas ni diagnósticos.','Reformula lo que relata una persona ficticia y pide confirmación.','Escribe dos frases atribuidas al relato, sin concluir una causa clínica.','Resume los datos confirmados y una pregunta pendiente del relato.'],
['Pregunta cuándo empezó una sensación ficticia y qué cambió después.','Distingue ontem, desde segunda-feira y há dois dias en una cronología.','Usa marcadores temporales para separar inicio, duración y cambio.','Repite una secuencia temporal ficticia para que el interlocutor la confirme.','Escribe una línea temporal breve con cuatro datos aportados por el personaje.','Comunica la cronología a un compañero, dejando explícito qué no se sabe.'],
['Pregunta qué siente el interlocutor sin ofrecer respuestas prefabricadas.','Distingue una descripción espontánea de una pregunta que sugiere una respuesta.','Practica preguntas abiertas y expresiones para pedir aclaraciones.','Reformula una frase ambigua sin añadir hipótesis clínicas.','Escribe un relato fiel usando relata, informa y não foi informado.','Separa la información de una persona ficticia de la de su acompañante.'],
['Identifica quién aporta cada dato en un relato ficticio.','Resume el motivo del relato sin convertirlo en una conclusión.','Practica la tercera persona y el discurso referido.','Presenta un resumen oral a un compañero y responde una duda.','Redacta una nota lingüística con dato, fuente y aspecto pendiente.','Revisa un resumen y elimina toda afirmación no confirmada por el relato.'],
['Escucha una variedad del portugués y anota lo que comprendiste sin juzgar el acento.','Compara dos formulaciones cotidianas con el mismo sentido.','Practica pedir repetición y comprobar una palabra desconocida.','Adapta tu ritmo a un interlocutor ficticio manteniendo el sentido.','Redacta un mensaje claro con palabras frecuentes y sin modismos ambiguos.','Explica una diferencia de registro o pronunciación sin afirmar que una variedad es incorrecta.'],
['Identifica el objetivo y el resultado de un texto académico ficticio.','Distingue palavras que indican comparación, conclusión y limitación.','Usa contudo, embora y portanto en relaciones de sentido adecuadas.','Explica oralmente la diferencia entre un hallazgo y una conclusión definitiva.','Redacta un resumen que incluya una limitación del texto.','Contrasta dos interpretaciones de los datos sin atribuir una causalidad no demostrada.'],
['Preséntate en una entrevista académica ficticia con motivación y contexto.','Describe una experiencia de aprendizaje con un ejemplo concreto.','Practica conectores causales y temporales al narrar una dificultad.','Responde una repregunta imprevista sobre cómo trabajas en equipo.','Escribe una respuesta académica breve con objetivo, ejemplo y aprendizaje.','Ensaya una entrevista de tres preguntas y registra qué mejorarías.'],
['Escucha un aviso y distingue qué cambió de qué permanece igual.','Identifica fecha, hora, lugar y destinatario de un mensaje ficticio.','Practica el futuro de subjuntivo al explicar qué hacer si cambia el aviso.','Transmite el aviso de forma oral y pide que el otro lo repita.','Redacta una versión escrita del aviso con una condición clara.','Corrige un malentendido del destinatario y confirma los datos nuevos.'],
['Contrasta lo que hacías al comenzar el curso con lo que haces ahora.','Describe dos habilidades adquiridas y una que necesita más práctica.','Usa imperfecto y presente para comparar tu aprendizaje.','Simula una conversación final con una modificación inesperada del horario.','Redacta un balance del curso con logros, dificultad y próximo objetivo.','Integra una presentación, una propuesta y una aclaración sin leer el guion.']
]
function validTransfer(t){return t==null||!!(t.version===1&&typeof t.answer==='string'&&t.answer.length<=1800&&typeof t.checked==='boolean'&&typeof t.text==='string'&&t.text.length<=1800&&typeof t.reviewed==='boolean'&&typeof t.done==='boolean'&&(!t.done||t.checked&&t.reviewed&&t.text.trim()&&t.answer.trim()))}
function transferPair(i,offset){let p=classData(i).lines.filter(x=>x[0]&&x[1]);return p[(i+offset)%p.length]}
function transferTask(i,b){
 let source=b===5?Math.max(0,i-[1,3,7,14][i%4]):i,p=transferPair(source,b),pt=p[0],es=p[1],kind=[0,3].includes(b)?'listen':b===1?'dictation':b===2||b===4?'choice':'recall'
 let correct=kind==='listen'?es:pt,options=null
 if(kind==='listen'||kind==='choice'){
  let candidates=[]
  for(let off of [18,42,66,90,114,138,1,7,13]){let other=(i+off)%156,x=transferPair(other,b+off)[kind==='listen'?1:0];if(norm(x)!==norm(correct)&&!candidates.some(v=>norm(v)===norm(x)))candidates.push(x);if(candidates.length===2)break}
  options=[correct,...candidates];let shift=(i*7+b*5)%3;options=options.slice(shift).concat(options.slice(0,shift))
 }
 let mission=transferMissions[Math.floor(i/6)][i%6],min=i<12?4:i<72?8:12
 let actions=[
 'Después de escuchar, registra en portugués dos expresiones que usarías en esta situación y explica su función.',
 'Pronuncia la frase tres veces sin leer; luego escribe una nueva frase relacionada, cambiando un dato.',
 'Produce una respuesta nueva en portugués que use la estructura de hoy; no copies la referencia.',
 'Representa ambos papeles en voz alta durante 60 segundos; escribe después dos intervenciones distintas.',
 'Escribe un mensaje completo en portugués, revisa una frase y explica qué cambiaste. Objetivo: '+(i<12?'12–20':i<72?'25–40':'40–60')+' palabras.',
 'Sin mirar las notas del día, recupera una expresión anterior y aplícala en una situación nueva; registra una duda para repasar.'
 ]
 return {kind,source,pt,es,correct,options,audio:['listen','dictation'].includes(kind)?pt:null,question:kind==='listen'?'Escucha la expresión y selecciona su significado.':kind==='dictation'?'Escucha y escribe la frase exacta.':kind==='choice'?'Selecciona la expresión en portugués: '+es:'Recupera en portugués la expresión anterior: '+es,mission,action:actions[b],min}
}
function transferDone(r){return !!r.transfer?.done}
function studyTransfer(reopen=false){
 let s=activeStudy;if(!s||s.r.mode!=='training')return
 if(!reopen&&(!s.stored||!s.running&&s.reason!=='manual'))studyStart()
 let r=s.r,t=transferTask(r.i,r.b),x=r.transfer??={version:1,answer:'',checked:false,text:'',reviewed:false,done:false},panel=document.getElementById('studyTransferPanel')
 if(!panel)return;panel.hidden=false
 panel.innerHTML='<article><h3>Transferencia · '+blockNames[r.b]+'</h3><p id=transferMission></p><h4>1. Recuperación verificable</h4><p id=transferQuestion></p>'+(t.audio?'<button id=transferAudio>Escuchar</button> <button id=transferSlow>Más lento</button>':'')+'<div id=transferInput></div><button id=transferCheck>Comprobar intento</button><p id=transferFeedback role=status></p><h4>2. Aplicación a una situación nueva</h4><p id=transferAction></p><label>Mi respuesta<textarea id=intransferText rows=4 maxlength=1800></textarea></label><button id=transferInspect>Revisar con referencia y criterios</button><p id=transferReference role=status></p><button class=cta id=transferFinish>Registrar práctica</button><p id=transferStatus role=status></p></article>'
 panel.querySelector('#transferMission').textContent=t.mission;panel.querySelector('#transferQuestion').textContent=t.question;panel.querySelector('#transferAction').textContent=t.action
 let box=panel.querySelector('#transferInput'),fb=panel.querySelector('#transferFeedback'),txt=panel.querySelector('#intransferText'),ref=panel.querySelector('#transferReference'),status=panel.querySelector('#transferStatus')
 const reset=()=>{x.checked=false;x.done=false;fb.textContent='';status.textContent='';studySave()}
 if(t.options){for(let [j,v] of t.options.entries()){let l=document.createElement('label'),radio=document.createElement('input');radio.type='radio';radio.name='transfer'+r.b;radio.checked=x.answer===v;radio.onchange=()=>{x.answer=v;reset()};l.append(radio,document.createTextNode(' '+v));box.append(l)}}else{let field=document.createElement('textarea');field.id='intransferAnswer';field.maxLength=1800;field.rows=2;field.setAttribute('aria-label','Tu respuesta');field.value=x.answer;field.oninput=()=>{x.answer=field.value;reset()};box.append(field)}
 if(t.audio){panel.querySelector('#transferAudio').onclick=()=>say(t.audio);panel.querySelector('#transferSlow').onclick=()=>say(t.audio,.75)}
 function feedback(){let ok=norm(x.answer)===norm(t.correct);fb.textContent=(ok?'Coincide. ':'Compara: ')+t.correct+(t.kind==='listen'?' · '+t.pt:'');return ok}
 panel.querySelector('#transferCheck').onclick=()=>{if(!x.answer.trim()){fb.textContent='Responde antes de comprobar.';return}let ok=feedback();x.checked=true;studyAnswer('transfer',ok);studySave()}
 txt.value=x.text;txt.oninput=()=>{x.text=txt.value;x.reviewed=false;x.done=false;ref.textContent='';status.textContent='';studyLast=performance.now();studySave()}
 function reference(){ref.textContent='Expresión de referencia: '+t.pt+' · '+t.es+'. Comprueba que tu respuesta cumple la misión, conserva los datos, usa portugués comprensible y no se limita a copiar el ejemplo. No es un solucionario de respuesta libre.'}
 panel.querySelector('#transferInspect').onclick=()=>{if(norm(x.text).split(' ').filter(Boolean).length<t.min){ref.textContent='Escribe al menos '+t.min+' palabras antes de revisar.';return}reference();x.reviewed=true;studySave()}
 panel.querySelector('#transferFinish').onclick=()=>{if(!x.checked||!x.reviewed){status.textContent='Primero comprueba la recuperación y revisa tu aplicación.';return}x.done=true;studySave();status.textContent='Práctica de transferencia registrada.'}
 if(x.checked)feedback();if(x.reviewed)reference();if(x.done)status.textContent='Práctica de transferencia registrada.';studySave()
}
function setIntensive(checked){analytics.intensive=checked;studySave();studyPaint()}

// Cumulative retrieval practice: independent from lesson completion and original grades.
const recallKey='falaRecall1',recallIntervals=[0,1,3,7,14,30,60]
const recallKinds=['Todas','Audio','Dictado','Frases','Conversación','Escritura','Cierre']
let recallData={version:1,items:{},attempts:[],length:10,filter:0},recallActive=null,recallTimer=null
function recallId(id){if(typeof id!=='string'||!/^\d{1,3}-[0-5]$/.test(id))return null;let [i,b]=id.split('-').map(Number);return i<156&&String(i)===id.split('-')[0]?{i,b}:null}
function validRecall(v){
 return !!(v?.version===1&&[5,10,15].includes(v.length)&&Number.isInteger(v.filter)&&v.filter>=0&&v.filter<=6&&v.items&&typeof v.items==='object'&&!Array.isArray(v.items)&&Object.entries(v.items).every(([id,x])=>recallId(id)&&x&&Number.isInteger(x.step)&&x.step>=0&&x.step<recallIntervals.length&&Number.isSafeInteger(x.due)&&x.due>=0&&Number.isSafeInteger(x.tries)&&x.tries>=1&&Number.isSafeInteger(x.hits)&&x.hits>=0&&x.hits<=x.tries&&Number.isSafeInteger(x.last)&&x.last>0)&&Array.isArray(v.attempts)&&v.attempts.length<=180&&v.attempts.every(a=>a&&Number.isSafeInteger(a.start)&&a.start>0&&Number.isSafeInteger(a.end)&&a.end>=0&&(!a.end||a.end>=a.start)&&Number.isSafeInteger(a.ms)&&a.ms>=0&&a.ms<=86400000&&Array.isArray(a.ids)&&a.ids.length>=1&&a.ids.length<=15&&a.ids.every(recallId)&&new Set(a.ids).size===a.ids.length&&Array.isArray(a.results)&&a.results.length===a.ids.length&&a.results.every(x=>x===null||typeof x==='boolean')&&(!a.end||a.results.every(x=>x!==null))))
}
try{let v=JSON.parse(falaStorage.getItem(recallKey));if(validRecall(v))recallData=v}catch{}
function recallSave(){try{falaStorage.setItem(recallKey,JSON.stringify(recallData))}catch{let e=document.getElementById('recallNotice');if(e)e.textContent='No se pudo guardar. Exporta un respaldo.'}}
function recallEligible(){
 let ids=[]
 for(let i=0;i<156;i++)for(let b=0;b<6;b++)if(done(i)||state[i]?.practice?.['ok'+b]===true)ids.push(i+'-'+b)
 return ids
}
function recallCandidates(now=Date.now(),filter=recallData.filter,eligible=recallEligible()){
 let errors=new Set(studyReviewQueue(now).filter(x=>x.k==='transfer').map(x=>x.r.i+'-'+x.r.b))
 return eligible.filter(id=>!filter||recallId(id).b===filter-1).map(id=>({id,record:recallData.items[id],error:errors.has(id)})).filter(x=>!x.record||x.record.due<=now).sort((a,b)=>Number(b.error)-Number(a.error)||Number(!a.record)-Number(!b.record)||(a.record?.due||0)-(b.record?.due||0)||recallId(a.id).i-recallId(b.id).i)
}
function recallSelect(now=Date.now(),filter=recallData.filter,length=recallData.length,eligible=recallEligible()){
 let q=recallCandidates(now,filter,eligible),selected=[],used=new Set()
 // Spread across lessons before taking more from the same lesson.
 for(let x of q){let i=recallId(x.id).i;if(used.has(i))continue;used.add(i);selected.push(x.id);if(selected.length===length)return selected}
 for(let x of q){if(!selected.includes(x.id))selected.push(x.id);if(selected.length===length)break}return selected
}
function recallUpdate(id,ok,now=Date.now()){
 let old=recallData.items[id],step=ok?Math.min(recallIntervals.length-1,(old?.step||0)+1):0
 recallData.items[id]={step,due:now+(ok?recallIntervals[step]*86400000:600000),tries:(old?.tries||0)+1,hits:(old?.hits||0)+(ok?1:0),last:now}
}
function recallStats(now=Date.now()){
 let h=recallData.attempts.filter(a=>a.end),recent=h.filter(a=>a.end>=now-7*86400000),eligible=new Set(recallEligible()),items=Object.entries(recallData.items).filter(([id])=>eligible.has(id)),due=recallCandidates(now,0,[...eligible])
 let total=recent.reduce((s,a)=>s+a.results.length,0),hits=recent.reduce((s,a)=>s+a.results.filter(Boolean).length,0)
 return {finished:h.length,total,hits,active:recent.reduce((s,a)=>s+a.ms,0),fresh:due.filter(x=>!x.record).length,due:due.filter(x=>x.record).length,consolidated:items.filter(([,x])=>x.step>=3).length,eligible:eligible.size}
}
function recallClockLabel(a){let left=a.ids.length*60000-a.ms;return studyFmt(a.ms)+' activo · '+(left>=0?'Restante '+studyFmt(left):'Excedente +'+studyFmt(-left))}
function recallTick(now=performance.now()){
 if(!recallActive)return;let x=recallActive,dt=Math.max(0,Math.min(2500,Math.round(now-x.last)));x.last=now;if(!document.hidden)x.a.ms=Math.min(86400000,x.a.ms+dt)
 let e=document.getElementById('recallClock');if(e)e.textContent=recallClockLabel(x.a)
 if(now-x.saved>=5000){x.saved=now;recallSave()}
}
function recallPause(){if(!recallActive)return;recallTick();clearInterval(recallTimer);recallTimer=null;recallActive=null;recallSave();let e=document.getElementById('recallToggle');if(e)e.textContent='Reanudar cronómetro'}
function recallStart(a){if(recallActive)return;let n=performance.now();recallActive={a,last:n,saved:n};recallTimer=setInterval(()=>recallTick(),250);let e=document.getElementById('recallToggle');if(e)e.textContent='Pausar cronómetro'}
document.addEventListener('visibilitychange',()=>{if(document.hidden)recallPause()})
function recallReport(){return {format:'FALA Repaso acumulativo',version:1,exportedAt:new Date().toISOString(),summary:recallStats(),sessions:recallData.attempts.filter(a=>a.end).map(a=>({date:new Date(a.end).toISOString(),activeMs:a.ms,items:a.results.length,matches:a.results.filter(Boolean).length}))}}
function recallExport(){let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(recallReport(),null,2)],{type:'application/json'}));a.href=u;a.download='FALA-Repaso-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function recallHome(){
 studyLeave();release();stopSound();clearInterval(examTick);document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0)
 let s=recallStats(),pending=recallData.attempts.find(a=>!a.end),history=recallData.attempts.filter(a=>a.end).slice().reverse(),available=recallCandidates().length
 A.innerHTML='<header><strong>FALA · Recuperación acumulativa</strong></header><button onclick="go(0)">Volver al inicio</button><h1>Repaso acumulativo</h1><article><p>Recupera expresiones de bloques que ya terminaste. Los aciertos y errores se programan para próximos repasos sin modificar tu nota original. No necesitas repasar todo cada día.</p><div class=studyMetrics><div><small>Repasos vencidos</small><b>'+s.due+'</b></div><div><small>Actividades nuevas disponibles</small><b>'+s.fresh+'</b></div><div><small>Recuperaciones espaciadas (3+ pasos)</small><b>'+s.consolidated+'</b></div><div><small>Aciertos últimos 7 días</small><b>'+(s.total?s.hits+'/'+s.total:'Sin medición')+'</b></div></div><p>'+s.eligible+' actividades habilitadas por bloques terminados · '+studyHrs(s.active)+' de repaso medido últimos 7 días.</p><label>Preguntas por ronda <select id=recallLength>'+[5,10,15].map(n=>'<option value="'+n+'" '+(n===recallData.length?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>Tipo de práctica <select id=recallFilter>'+recallKinds.map((k,i)=>'<option value="'+i+'" '+(i===recallData.filter?'selected':'')+'>'+k+'</option>').join('')+'</select></label><p>'+available+' preguntas disponibles para la selección actual.</p><button class=cta onclick="recallBegin()" '+(!pending&&!available?'disabled':'')+'>'+(pending?'Retomar ronda':'Comenzar ronda')+'</button>'+(pending?'<p>La ronda en curso conserva su selección original.</p>':'')+(!s.eligible?'<p>Completa al menos un bloque para habilitar el repaso.</p><button onclick="go(1,0)">Abrir primera lección</button>':'')+'</article><article><div class=studyStatTop><h2>Historial de rondas</h2><button onclick="recallExport()">Exportar informe</button></div>'+(history.length?history.map(a=>'<p>'+new Date(a.end).toLocaleString('es-PE')+' · '+a.results.filter(Boolean).length+'/'+a.results.length+' coincidencias · '+studyHrs(a.ms)+' activo</p>').join(''):'<p>Aún no hay rondas completas.</p>')+'</article>'
 document.getElementById('recallLength').onchange=e=>{recallData.length=Number(e.target.value);recallSave();recallHome()}
 document.getElementById('recallFilter').onchange=e=>{recallData.filter=Number(e.target.value);recallSave();recallHome()}
}
function recallBegin(){
 let a=recallData.attempts.find(x=>!x.end)
 if(!a){let ids=recallSelect();if(!ids.length)return recallHome();if(recallData.attempts.length>=180){alert('El historial alcanzó su límite. Exporta tu respaldo.');return}a={start:Date.now(),end:0,ms:0,ids,results:ids.map(()=>null)};recallData.attempts.push(a);recallSave()}
 let j=a.results.indexOf(null);if(j<0){a.end=Date.now();recallSave();return recallResult(a)}recallQuestion(a,j)
}
function recallQuestion(a,j,autoStart=true){
 stopSound();let id=a.ids[j],{i,b}=recallId(id),t=transferTask(i,b)
 A.innerHTML='<header><strong>Repaso · '+blockNames[b]+'</strong><small>'+(j+1)+'/'+a.ids.length+'</small></header><button onclick="recallHome()">Guardar y salir</button><article><progress max="'+a.ids.length+'" value="'+j+'"></progress><div class=studyStatTop><strong id=recallClock>'+recallClockLabel(a)+'</strong><button id=recallToggle>Pausar cronómetro</button></div><p>Sesión '+(i+1)+' · '+units[Math.floor(i/6)]+'</p><h2 id=recallPrompt></h2>'+(t.audio?'<button id=recallAudio>Escuchar</button> <button id=recallSlow>Más lento</button>':'')+'<div id=recallInput></div><button class=cta id=recallCheck>Comprobar</button><p id=recallNotice role=status></p><button id=recallNext hidden>Continuar</button></article>'
 document.getElementById('recallPrompt').textContent=t.question
 let box=document.getElementById('recallInput'),fb=document.getElementById('recallNotice'),btn=document.getElementById('recallCheck'),next=document.getElementById('recallNext'),value=''
 if(t.audio){document.getElementById('recallAudio').onclick=()=>say(t.audio);document.getElementById('recallSlow').onclick=()=>say(t.audio,.75)}
 if(t.options){let shift=(recallData.items[id]?.tries||0)%t.options.length,options=t.options.slice(shift).concat(t.options.slice(0,shift));options.forEach(v=>{let l=document.createElement('label'),r=document.createElement('input');r.type='radio';r.name='recall';r.onchange=()=>value=v;l.append(r,document.createTextNode(' '+v));box.append(l)})}else{let field=document.createElement('textarea');field.rows=3;field.maxLength=1800;field.setAttribute('aria-label','Respuesta');field.oninput=()=>value=field.value;box.append(field)}
 document.getElementById('recallToggle').onclick=()=>recallActive?recallPause():recallStart(a)
 btn.onclick=()=>{if(!value.trim()){fb.textContent='Escribe o selecciona una respuesta.';return}if(a.results[j]!==null)return;let ok=norm(value)===norm(t.correct);a.results[j]=ok;recallUpdate(id,ok);recallSave();fb.textContent=(ok?'Coincide. Próximo repaso programado.':'Referencia: '+t.correct+'. Vuelve a recuperarla en diez minutos.')+(t.kind==='listen'?' · '+t.pt:'');box.querySelectorAll('input,textarea').forEach(e=>e.disabled=true);btn.disabled=true;next.hidden=false}
 next.onclick=()=>{if(j+1<a.ids.length)recallQuestion(a,j+1,!!recallActive);else{recallPause();a.end=Date.now();recallSave();recallResult(a)}}
 if(!recallActive){if(autoStart)recallStart(a);else document.getElementById('recallToggle').textContent='Reanudar cronómetro'}scrollTo(0,0)
}
function recallResult(a){
 recallPause();stopSound();let hits=a.results.filter(Boolean).length
 A.innerHTML='<header><strong>Resultado del repaso</strong></header><button onclick="recallHome()">Volver al repaso</button><h1>'+hits+'/'+a.ids.length+' coincidencias</h1><article><p>'+studyHrs(a.ms)+' de práctica activa medida. Estas preguntas comprueban coincidencias o recuperación de expresiones, no son una nota de competencia oral.</p><p>Los aciertos vuelven a aparecer en intervalos crecientes; los errores regresan después de diez minutos.</p><button class=cta onclick="recallHome()">Consultar historial</button></article>'
}

// FALA Língua: self-contained learning content, no paid services or external NLP.
const languageKey='falaLanguage1'
const verbPronouns=['eu','você','nós','vocês'],verbTenses=['Presente','Pretérito perfeito','Pretérito imperfeito','Futuro do presente']
const verbLex=[
 ['falar','hablar'],['estudar','estudiar'],['trabalhar','trabajar'],['morar','vivir'],['comprar','comprar'],['perguntar','preguntar'],['responder','responder'],['aprender','aprender'],['comer','comer'],['beber','beber'],['receber','recibir'],['escrever','escribir'],['abrir','abrir'],['partir','partir'],['assistir','asistir / ver'],['decidir','decidir'],['ficar','quedarse'],['chegar','llegar'],['começar','empezar'],['conhecer','conocer'],['ser','ser'],['estar','estar'],['ter','tener'],['ir','ir'],['fazer','hacer'],['dizer','decir'],['poder','poder'],['querer','querer'],['vir','venir'],['ver','ver'],['trazer','traer'],['saber','saber']
]
const irregularVerbs={
 ser:[['sou','é','somos','são'],['fui','foi','fomos','foram'],['era','era','éramos','eram']],
 estar:[['estou','está','estamos','estão'],['estive','esteve','estivemos','estiveram'],['estava','estava','estávamos','estavam']],
 ter:[['tenho','tem','temos','têm'],['tive','teve','tivemos','tiveram'],['tinha','tinha','tínhamos','tinham']],
 ir:[['vou','vai','vamos','vão'],['fui','foi','fomos','foram'],['ia','ia','íamos','iam']],
 fazer:[['faço','faz','fazemos','fazem'],['fiz','fez','fizemos','fizeram'],['fazia','fazia','fazíamos','faziam']],
 dizer:[['digo','diz','dizemos','dizem'],['disse','disse','dissemos','disseram'],['dizia','dizia','dizíamos','diziam']],
 poder:[['posso','pode','podemos','podem'],['pude','pôde','pudemos','puderam'],['podia','podia','podíamos','podiam']],
 querer:[['quero','quer','queremos','querem'],['quis','quis','quisemos','quiseram'],['queria','queria','queríamos','queriam']],
 vir:[['venho','vem','vimos','vêm'],['vim','veio','viemos','vieram'],['vinha','vinha','vínhamos','vinham']],
 ver:[['vejo','vê','vemos','veem'],['vi','viu','vimos','viram'],['via','via','víamos','viam']],
 trazer:[['trago','traz','trazemos','trazem'],['trouxe','trouxe','trouxemos','trouxeram'],['trazia','trazia','trazíamos','traziam']],
 saber:[['sei','sabe','sabemos','sabem'],['soube','soube','soubemos','souberam'],['sabia','sabia','sabíamos','sabiam']]
}
function conjugate(v,t,p){
 if(t===3)return ({fazer:'far',dizer:'dir',trazer:'trar'}[v]||v)+['ei','á','emos','ão'][p]
 if(irregularVerbs[v])return irregularVerbs[v][t][p]
 let group=['ar','er','ir'].indexOf(v.slice(-2)),stem=v.slice(0,-2),end=[
 [['o','a','amos','am'],['o','e','emos','em'],['o','e','imos','em']],
 [['ei','ou','amos','aram'],['i','eu','emos','eram'],['i','iu','imos','iram']],
 [['ava','ava','ávamos','avam'],['ia','ia','íamos','iam'],['ia','ia','íamos','iam']]
 ][t][group][p]
 if(t===1&&p===0)stem=({ficar:'fiqu',chegar:'chegu','começar':'comec'}[v]||stem)
 if(t===0&&p===0&&v==='conhecer')stem='conheç'
 return stem+end
}
const correctionCards=[
 ['Identidad','Eu é do Peru.','Eu sou do Peru.','Eu combina con sou.'],
 ['Identidad','Nós é estudantes.','Nós somos estudantes.','Nós combina con somos.'],
 ['Identidad','Ela são brasileira.','Ela é brasileira.','Ela combina con é.'],
 ['Preposiciones','Eu moro na Lima.','Eu moro em Lima.','Lima normalmente se usa sin artículo.'],
 ['Preposiciones','Vou a o mercado.','Vou ao mercado.','A + o = ao.'],
 ['Preposiciones','Estou em a biblioteca.','Estou na biblioteca.','Em + a = na.'],
 ['Preposiciones','Voltei de o Brasil.','Voltei do Brasil.','De + o = do.'],
 ['Preposiciones','Falo com a Ana sobre de curso.','Falo com a Ana sobre o curso.','Sobre introduce el tema sin de.'],
 ['Preposiciones','Preciso uma ajuda.','Preciso de ajuda.','Precisar de + sustantivo.'],
 ['Preposiciones','Gosto estudar português.','Gosto de estudar português.','Gostar de + infinitivo.'],
 ['Concordancia','As sala estão abertas.','As salas estão abertas.','Artículo y sustantivo en plural.'],
 ['Concordancia','Os livros está aqui.','Os livros estão aqui.','Sujeto plural y verbo plural.'],
 ['Concordancia','Minhas aula começa cedo.','Minhas aulas começam cedo.','Plural en sustantivo y verbo.'],
 ['Concordancia','Ela está cansado.','Ela está cansada.','Adjetivo concuerda en femenino.'],
 ['Concordancia','O documento está pronta.','O documento está pronto.','Adjetivo concuerda en masculino.'],
 ['Interferencia','Soy estudante de medicina.','Sou estudante de medicina.','Sou es portugués; soy es español.'],
 ['Interferencia','Muchas gracias pela ajuda.','Muito obrigado pela ajuda.','En portugués se usa muito obrigado; obrigada también es posible.'],
 ['Interferencia','Eu tengo vinte anos.','Eu tenho vinte anos.','Tenho, no tengo.'],
 ['Interferencia','Eu vivo en Recife.','Eu vivo em Recife.','La preposición portuguesa es em.'],
 ['Interferencia','Necesito de informação.','Preciso de informação.','Precisar de expresa necesidad.'],
 ['Interferencia','Pero eu não posso.','Mas eu não posso.','Mas expresa contraste.'],
 ['Interferencia','Eu quero mais não tenho tempo.','Eu quero, mas não tenho tempo.','Mas = pero; mais = más.'],
 ['Interferencia','Eu vou escrever una mensagem.','Eu vou escrever uma mensagem.','Una se escribe uma.'],
 ['Pasado','Ontem eu vou ao mercado.','Ontem eu fui ao mercado.','Fui expresa acción concluida.'],
 ['Pasado','Ontem ela recebe a notícia.','Ontem ela recebeu a notícia.','Recebeu: pretérito perfeito.'],
 ['Pasado','Na semana passada nós temos uma aula.','Na semana passada nós tivemos uma aula.','Tivemos: pretérito de ter.'],
 ['Pasado','Eu faz o relatório ontem.','Eu fiz o relatório ontem.','Fiz es el pasado de fazer con eu.'],
 ['Pasado','Eles chega ontem.','Eles chegaram ontem.','Llegada concluida, plural.'],
 ['Pasado','Quando era criança, eu jogo todos os dias.','Quando era criança, eu jogava todos os dias.','Imperfecto para hábitos del pasado.'],
 ['Pasado','Antes nós mora perto da faculdade.','Antes nós morávamos perto da faculdade.','Morávamos es el imperfecto de nós.'],
 ['Futuro','Amanhã eu fui à aula.','Amanhã eu irei à aula.','Irei expresa futuro; vou à aula también puede funcionar.'],
 ['Futuro','Na próxima semana nós estudou.','Na próxima semana nós estudaremos.','Estudaremos: futuro de nós.'],
 ['Futuro','Eu fazêrei o trabalho.','Eu farei o trabalho.','Fazer tiene futuro irregular: farei.'],
 ['Futuro','Ela dizerei a verdade.','Ela dirá a verdade.','Dirá: futuro de dizer en tercera persona.'],
 ['Ortografía','Voce mora aqui?','Você mora aqui?','Você lleva acento circunflejo.'],
 ['Ortografía','Eu tambem estudo.','Eu também estudo.','Também lleva acento agudo.'],
 ['Ortografía','Nao quero café.','Não quero café.','Não lleva tilde nasal.'],
 ['Ortografía','Amanha tenho aula.','Amanhã tenho aula.','Amanhã lleva tilde nasal.'],
 ['Ortografía','O medico chegou.','O médico chegou.','Médico, sustantivo, lleva acento.'],
 ['Ortografía','A informacao está certa.','A informação está certa.','Informação lleva ç y ã.'],
 ['Ortografía','Quero um pao.','Quero um pão.','Pão lleva tilde nasal.'],
 ['Ortografía','Ele tem uma reuniao.','Ele tem uma reunião.','Reunião lleva tilde nasal.'],
 ['Preguntas','Aonde você mora?','Onde você mora?','Onde se usa con ubicación; aonde indica destino.'],
 ['Preguntas','Qual são os horários?','Quais são os horários?','Quais concuerda con horarios en plural.'],
 ['Preguntas','Quanto custa os livros?','Quanto custam os livros?','Custam concuerda con livros.'],
 ['Preguntas','Que horas é?','Que horas são?','En preguntas de hora se usa normalmente el plural.'],
 ['Registro','Me dá o comprovante, senhor.','Poderia me dar o comprovante, senhor?','Poderia suaviza una petición formal.'],
 ['Registro','Quero que responde logo.','Gostaria que respondesse em breve.','Una formulación formal y cortés.'],
 ['Conectores','Perdi o ônibus, porque cheguei tarde.','Perdi o ônibus, por isso cheguei tarde.','Si perder el autobús causó el retraso, por isso expresa consecuencia.'],
 ['Conectores','Estudei muito, mais errei.','Estudei muito, mas errei.','Mas introduce contraste.'],
 ['Conectores','Embora está cansado, estudou.','Embora estivesse cansado, estudou.','Embora introduce una concesión con subjuntivo.'],
 ['Conectores','Se eu tivesse tempo, estudo mais.','Se eu tivesse tempo, estudaria mais.','Hipótesis con condicional.'],
 ['Clínico','A pessoa relata dor, então tem uma doença.','A pessoa relata dor; a causa não foi informada.','Separa el relato de conclusiones no establecidas.'],
 ['Clínico','Não sei o horário, então foi às oito.','Não sei o horário; esse dado não foi informado.','No inventes un dato que falta.'],
 ['Clínico','O acompanhante disse e eu confirmei tudo.','O acompanhante informou o relato; ainda não confirmei os dados.','Distingue fuente de verificación.'],
 ['Clínico','A pessoa disse desde ontem e agora é diagnóstico.','A pessoa disse que começou ontem; não há diagnóstico informado.','Expresa la cronología sin concluir un diagnóstico.']
]
// Contextual phrases: originals, deliberately distinguish exact retrieval from free communication.
const wordGroups=[
 ['Cortesía',[['Com licença','Con permiso'],['Fique à vontade','Siéntete a gusto'],['Pois não?','¿En qué puedo ayudar?'],['Não se preocupe','No te preocupes'],['Tudo certo','Todo bien'],['Que bom!','¡Qué bueno!'],['Até logo','Hasta luego'],['Foi um prazer','Fue un gusto']]],
 ['Compras',[['Está em promoção','Está en oferta'],['Posso experimentar?','¿Puedo probármelo?'],['Tem outro tamanho?','¿Tiene otra talla?'],['À vista','Al contado'],['Parcelado','En cuotas'],['Preciso de troco','Necesito cambio'],['Pode embalar?','¿Puede envolverlo?'],['Está fora do orçamento','Está fuera del presupuesto']]],
 ['Transporte',[['Ponto de ônibus','Paradero de autobús'],['Estou a caminho','Estoy en camino'],['O ônibus está lotado','El autobús está lleno'],['Vou descer aqui','Voy a bajar aquí'],['Qual é a tarifa?','¿Cuál es la tarifa?'],['Há um desvio','Hay un desvío'],['Fica no caminho','Queda de camino'],['Cheguei com antecedência','Llegué con anticipación']]],
 ['Alojamiento',[['A tomada','El enchufe'],['O lençol','La sábana'],['A toalha','La toalla'],['O chuveiro','La ducha'],['A torneira','El grifo'],['Está sem energia','No tiene electricidad'],['A chave reserva','La llave de repuesto'],['O térreo','La planta baja']]],
 ['Comida',[['Sem açúcar','Sin azúcar'],['Pouco sal','Poca sal'],['Para viagem','Para llevar'],['A conta, por favor','La cuenta, por favor'],['O cardápio','La carta'],['A sobremesa','El postre'],['Está bem temperado','Está bien sazonado'],['Pode trazer talheres?','¿Puede traer cubiertos?']]],
 ['Estudios',[['O prazo de entrega','El plazo de entrega'],['A matrícula','La inscripción'],['O comprovante','El comprobante'],['A presença','La asistencia'],['A turma','El grupo de clase'],['O orientador','El asesor académico'],['Entregar o trabalho','Entregar el trabajo'],['Tirar uma dúvida','Resolver una duda']]],
 ['Comunicación',[['Pode soletrar?','¿Puede deletrear?'],['Não captei','No lo capté'],['Deixa eu confirmar','Déjame confirmar'],['Entendi errado','Entendí mal'],['Em outras palavras','En otras palabras'],['Quer dizer que…','Quiere decir que…'],['Como assim?','¿Cómo así?'],['Só para esclarecer','Solo para aclarar']]],
 ['Tiempo',[['Daqui a pouco','Dentro de poco'],['Anteontem','Anteayer'],['Depois de amanhã','Pasado mañana'],['De vez em quando','De vez en cuando'],['Até o fim do dia','Hasta fin del día'],['Ao longo da semana','A lo largo de la semana'],['Em breve','En breve'],['Por enquanto','Por ahora']]],
 ['Conectores',[['Além disso','Además de eso'],['Apesar disso','A pesar de eso'],['Por outro lado','Por otro lado'],['Portanto','Por tanto'],['Contudo','Sin embargo'],['Desde que','Siempre que'],['Caso contrário','De lo contrario'],['Em vez de','En lugar de']]],
 ['Entrevista clínica',[['O motivo da consulta','El motivo de consulta'],['O início do relato','El inicio del relato'],['Qual lado?','¿Qué lado?'],['Como você descreveria?','¿Cómo lo describiría?'],['Com que frequência?','¿Con qué frecuencia?'],['O que mudou?','¿Qué cambió?'],['Esse dado não foi informado','Ese dato no fue informado'],['Você pode confirmar?','¿Puede confirmar?']]],
 ['Equipo y registros',[['O relato do acompanhante','El relato del acompañante'],['A informação pendente','La información pendiente'],['A passagem de plantão','El pase de turno'],['O prontuário','La historia clínica'],['O atendimento','La atención'],['A unidade de saúde','La unidad de salud'],['Registrar a informação','Registrar la información'],['Esclarecer uma dúvida','Aclarar una duda']]],
 ['Académico',[['A amostra','La muestra'],['O achado','El hallazgo'],['A limitação','La limitación'],['A hipótese','La hipótesis'],['O desfecho','El desenlace'],['Os dados coletados','Los datos recopilados'],['A análise dos resultados','El análisis de los resultados'],['A conclusão preliminar','La conclusión preliminar']]]
]
const languageBank=[]
verbLex.forEach(([v,es],i)=>verbTenses.forEach((tense,t)=>verbPronouns.forEach((p,j)=>languageBank.push({id:'v-'+i+'-'+t+'-'+j,type:'verb',group:tense,prompt:p+' · '+v+' ('+es+')',answer:conjugate(v,t,j),note:'Conjugación de '+v+' con '+p+' en '+tense+'.'}))))
correctionCards.forEach(([g,q,a,n],i)=>languageBank.push({id:'g-'+i,type:'grammar',group:g,prompt:q,answer:a,note:n}))
wordGroups.forEach(([g,words],i)=>words.forEach(([a,q],j)=>languageBank.push({id:'w-'+i+'-'+j,type:'word',group:g,prompt:q,answer:a,note:'Una expresión de referencia de portugués brasileño; otras formulaciones pueden ser válidas.'})))
const languageIndex=new Map(languageBank.map(x=>[x.id,x]))
let languageActive=null,languageTimer=null,languageData={version:1,items:{},rounds:[],draft:'',type:'verb',group:'Todas',length:10}
function validLanguage(x){return !!(x?.version===1&&['verb','grammar','word','mixed'].includes(x.type)&&typeof x.group==='string'&&x.group.length<=80&&[5,10,15].includes(x.length)&&typeof x.draft==='string'&&x.draft.length<=5000&&x.items&&typeof x.items==='object'&&!Array.isArray(x.items)&&Object.entries(x.items).every(([id,v])=>languageIndex.has(id)&&v&&Number.isInteger(v.step)&&v.step>=0&&v.step<=5&&Number.isSafeInteger(v.due)&&v.due>=0&&Number.isSafeInteger(v.tries)&&v.tries>0&&Number.isSafeInteger(v.hits)&&v.hits>=0&&v.hits<=v.tries)&&Array.isArray(x.rounds)&&x.rounds.length<=200&&x.rounds.every(r=>r&&Number.isSafeInteger(r.start)&&r.start>0&&Number.isSafeInteger(r.end)&&r.end>=0&&(!r.end||r.end>=r.start)&&(r.ms==null||Number.isSafeInteger(r.ms)&&r.ms>=0&&r.ms<=86400000)&&Array.isArray(r.ids)&&r.ids.length>0&&r.ids.length<=15&&r.ids.every(id=>languageIndex.has(id))&&new Set(r.ids).size===r.ids.length&&Array.isArray(r.results)&&r.results.length===r.ids.length&&r.results.every(v=>v===null||typeof v==='boolean')&&(!r.end||r.results.every(v=>v!==null))))}
try{let x=JSON.parse(falaStorage.getItem(languageKey));if(validLanguage(x))languageData=x}catch{}
function languageSave(){try{falaStorage.setItem(languageKey,JSON.stringify(languageData))}catch{let e=document.getElementById('languageNotice');if(e)e.textContent='No se pudo guardar; exporta un respaldo.'}}
function languageOptions(type){return ['Todas',...new Set(languageBank.filter(x=>type==='mixed'||x.type===type).map(x=>x.group))]}
function languageCandidates(now=Date.now(),type=languageData.type,group=languageData.group){return languageBank.filter(q=>(type==='mixed'||q.type===type)&&(group==='Todas'||q.group===group)&&(!languageData.items[q.id]||languageData.items[q.id].due<=now)).sort((a,b)=>Number(!languageData.items[a.id])-Number(!languageData.items[b.id])||(languageData.items[a.id]?.due||0)-(languageData.items[b.id]?.due||0))}
function languageSelect(now=Date.now(),type=languageData.type,group=languageData.group,n=languageData.length){
 let all=languageCandidates(now,type,group),chosen=[],seen=new Set()
 if(type==='mixed'){let groups=['verb','grammar','word'].map(t=>all.filter(x=>x.type===t));while(chosen.length<n&&groups.some(g=>g.length))for(let g of groups){if(g.length&&chosen.length<n)chosen.push(g.shift().id)}return chosen}
 for(let q of all){let k=type==='verb'?q.id.split('-').slice(0,2).join('-'):q.group;if(seen.has(k))continue;seen.add(k);chosen.push(q.id);if(chosen.length===n)return chosen}
 for(let q of all){if(!chosen.includes(q.id))chosen.push(q.id);if(chosen.length===n)break}return chosen
}
function languageUpdate(id,ok,now=Date.now()){let x=languageData.items[id],step=ok?Math.min(5,(x?.step||0)+1):0;languageData.items[id]={step,due:now+(ok?[0,1,3,7,14,30][step]*86400000:600000),tries:(x?.tries||0)+1,hits:(x?.hits||0)+(ok?1:0)}}
function languageMatch(a,b){let n=norm(a),m=norm(b);return n&&n===m?'exact':n&&bare(n)===bare(m)?'accent':'different'}
function languageClock(r){let ms=r.ms||0,left=r.ids.length*60000-ms;return studyFmt(ms)+' activo · '+(left>=0?'Restante '+studyFmt(left):'Excedente +'+studyFmt(-left))}
function languageTick(now=performance.now()){if(!languageActive)return;let x=languageActive,dt=Math.max(0,Math.min(2500,Math.round(now-x.last)));x.last=now;if(!document.hidden)x.r.ms=Math.min(86400000,(x.r.ms||0)+dt);let e=document.getElementById('languageClock');if(e)e.textContent=languageClock(x.r);if(now-x.saved>=5000){x.saved=now;languageSave()}}
function languagePause(){if(!languageActive)return;languageTick();clearInterval(languageTimer);languageActive=null;languageTimer=null;languageSave();let e=document.getElementById('languageTimer');if(e)e.textContent='Reanudar'}
function languageStart(r){if(languageActive)return;let now=performance.now();languageActive={r,last:now,saved:now};languageTimer=setInterval(()=>languageTick(),250);let e=document.getElementById('languageTimer');if(e)e.textContent='Pausar'}
document.addEventListener('visibilitychange',()=>{if(document.hidden)languagePause()})
const writingRules=[
 ['soy','sou','Posible interferencia del español; comprueba el verbo ser.'],['tengo','tenho','Posible interferencia del español.'],['gracias','obrigado / obrigada','Usa la forma adecuada a quien habla.'],['pero','mas','Posible conector en español.'],['necesito','preciso','En portugués, precisar de + sustantivo.'],['también','também','Revisa la forma portuguesa.'],['mucho','muito','Posible interferencia del español.'],['buenos días','bom dia','Saludo habitual en portugués brasileño.'],['voce','você','Revisa el acento.'],['tambem','também','Revisa el acento.'],['nao','não','Revisa la nasalización escrita.'],['amanha','amanhã','Revisa la nasalización escrita.'],['informacao','informação','Revisa la cedilla y la tilde nasal.'],['reuniao','reunião','Revisa la tilde nasal.'],['portugues','português','Revisa el acento.'],['pao','pão','Revisa la tilde nasal.'],['coracao','coração','Revisa la cedilla y la tilde nasal.'],['atencao','atenção','Revisa la cedilla y la tilde nasal.']
]
function writingReview(raw){
 let text=norm(raw),words=text.split(' ').filter(Boolean),hints=writingRules.filter(([a])=>(' '+text+' ').includes(' '+norm(a)+' ')).map(([found,suggest,why])=>({found,suggest,why}))
 return {words:words.length,sentences:raw.trim()?raw.trim().split(/[.!?]+/).filter(x=>x.trim()).length:0,hints}
}
function languageHome(){
 studyLeave();release();stopSound();clearInterval(examTick);document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0)
 let types={verb:'Conjugación',grammar:'Gramática y corrección',word:'Vocabulario',mixed:'Práctica mixta'},h=languageData.rounds.filter(r=>r.end),pending=languageData.rounds.find(r=>!r.end),eligible=languageCandidates().length,total=Object.keys(languageData.items).length
 A.innerHTML='<header><strong>FALA Língua</strong></header><button onclick="go(0)">Volver al inicio</button><h1>Gramática, verbos y vocabulario</h1><article><p>Practica la recuperación de formas y expresiones sin depender de servicios externos. Se comparan respuestas de referencia, no equivalencias semánticas ni una certificación de idioma.</p><div class=studyMetrics><div><small>Formas verbales</small><b>'+languageBank.filter(x=>x.type==='verb').length+'</b></div><div><small>Frases de revisión</small><b>'+correctionCards.length+'</b></div><div><small>Expresiones</small><b>'+languageBank.filter(x=>x.type==='word').length+'</b></div><div><small>Practicadas</small><b>'+total+'</b></div></div><label>Área <select id=languageType>'+Object.entries(types).map(([k,v])=>'<option value="'+k+'" '+(languageData.type===k?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>Tema <select id=languageGroup>'+languageOptions(languageData.type).map(g=>'<option '+(languageData.group===g?'selected':'')+'>'+g+'</option>').join('')+'</select></label><label>Preguntas <select id=languageLength>'+[5,10,15].map(n=>'<option value="'+n+'" '+(languageData.length===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label><p>'+eligible+' ejercicios disponibles; los repasos se programan según aciertos.</p><button class=cta onclick="languageBegin()" '+(!eligible&&!pending?'disabled':'')+'>'+(pending?'Retomar ronda':'Comenzar entrenamiento')+'</button><button onclick="verbReference()">Consultar conjugaciones</button><button onclick="writingHome()">Revisar un texto</button></article><article><h2>Historial de práctica</h2>'+(h.length?h.slice().reverse().map(r=>'<p>'+new Date(r.end).toLocaleDateString('es-PE')+' · '+r.results.filter(Boolean).length+'/'+r.ids.length+' coincidencias · '+studyHrs(r.ms||0)+'</p>').join(''):'<p>Aún no hay rondas completas.</p>')+'</article>'
 document.getElementById('languageType').onchange=e=>{languageData.type=e.target.value;languageData.group='Todas';languageSave();languageHome()}
 document.getElementById('languageGroup').onchange=e=>{languageData.group=e.target.value;languageSave();languageHome()}
 document.getElementById('languageLength').onchange=e=>{languageData.length=Number(e.target.value);languageSave();languageHome()}
}
function languageBegin(){let r=languageData.rounds.find(x=>!x.end);if(!r){let ids=languageSelect();if(!ids.length)return languageHome();if(languageData.rounds.length>=200){alert('El historial alcanzó su límite. Exporta un respaldo.');return}r={start:Date.now(),end:0,ms:0,ids,results:ids.map(()=>null)};languageData.rounds.push(r);languageSave()}let j=r.results.indexOf(null);if(j<0){r.end=Date.now();languageSave();return languageResult(r)}languageQuestion(r,j)}
function languageQuestion(r,j,autoStart=true){
 stopSound();let q=languageIndex.get(r.ids[j])
 A.innerHTML='<header><strong>'+q.group+'</strong><small>'+(j+1)+'/'+r.ids.length+'</small></header><button onclick="languageHome()">Guardar y salir</button><article><progress max="'+r.ids.length+'" value="'+j+'"></progress><div class=studyStatTop><strong id=languageClock>'+languageClock(r)+'</strong><button id=languageTimer>Pausar</button></div><p>'+(q.type==='verb'?'Escribe solo el verbo conjugado.':q.type==='grammar'?'Reescribe la frase teniendo en cuenta el contexto y la estructura. Existen variantes válidas.':'Recupera la expresión en portugués.')+'</p><h2 id=languagePrompt></h2><label>Tu intento<textarea id=languageInput rows=3 maxlength=1800></textarea></label><button id=languageCheck class=cta>Comprobar</button><p id=languageNotice role=status></p><button id=languageAudio hidden>Escuchar referencia</button><button id=languageNext hidden>Continuar</button></article>'
 document.getElementById('languagePrompt').textContent=q.prompt
 let field=document.getElementById('languageInput'),notice=document.getElementById('languageNotice'),check=document.getElementById('languageCheck'),next=document.getElementById('languageNext'),audio=document.getElementById('languageAudio')
 check.onclick=()=>{if(!field.value.trim()){notice.textContent='Escribe tu intento.';return}if(r.results[j]!==null)return;let match=languageMatch(field.value,q.answer),ok=match==='exact';r.results[j]=ok;languageUpdate(q.id,ok);languageSave();notice.textContent=(ok?'Coincide. ':match==='accent'?'Revisa la ortografía y los acentos. ':'Compara con la referencia; una expresión alternativa puede ser válida. ')+q.answer+' · '+q.note;field.disabled=check.disabled=true;next.hidden=audio.hidden=false}
 audio.onclick=()=>say(q.answer)
 document.getElementById('languageTimer').onclick=()=>languageActive?languagePause():languageStart(r);next.onclick=()=>{if(j+1<r.ids.length)languageQuestion(r,j+1,!!languageActive);else{languagePause();r.end=Date.now();languageSave();languageResult(r)}};if(!languageActive){if(autoStart)languageStart(r);else document.getElementById('languageTimer').textContent='Reanudar'}scrollTo(0,0)
}
function languageResult(r){languagePause();stopSound();A.innerHTML='<header><strong>Resultado de la ronda</strong></header><button onclick="languageHome()">Volver a FALA Língua</button><h1>'+r.results.filter(Boolean).length+'/'+r.ids.length+' coincidencias</h1><article><p>Los aciertos vuelven a aparecer en intervalos mayores, los errores en diez minutos. La comparación es con la referencia, no una nota de dominio del idioma.</p><button class=cta onclick="languageHome()">Ver historial</button></article>'}
function verbReference(i=0){stopSound();let [v,es]=verbLex[i];A.innerHTML='<header><strong>Conjugaciones</strong></header><button onclick="languageHome()">Volver</button><h1>'+v+' · '+es+'</h1><label>Verbo<select id=verbSelect>'+verbLex.map(([a,b],j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+a+' · '+b+'</option>').join('')+'</select></label>'+verbTenses.map((t,j)=>'<article><h3>'+t+'</h3>'+verbPronouns.map((p,k)=>'<p lang=pt-BR>'+p+' <b>'+conjugate(v,j,k)+'</b></p>').join('')+'</article>').join('');document.getElementById('verbSelect').onchange=e=>verbReference(Number(e.target.value));scrollTo(0,0)}
function writingHome(){
 stopSound();A.innerHTML='<header><strong>Taller de escritura</strong></header><button onclick="languageHome()">Volver</button><h1>Revisar mi texto</h1><article><p>Comprobación local de interferencias frecuentes y ortografía. No es un corrector gramatical completo: una sugerencia puede no aplicar en una cita o en otro contexto. Se guardará el borrador en tu cuenta; utiliza datos ficticios.</p><textarea id=writingDraft rows=8 maxlength=5000 aria-label="Texto en portugués"></textarea><button class=cta id=writingCheck>Revisar</button><div id=writingResults></div></article>'
 let field=document.getElementById('writingDraft'),box=document.getElementById('writingResults');field.value=languageData.draft;field.oninput=()=>{languageData.draft=field.value;languageSave();box.replaceChildren()}
 document.getElementById('writingCheck').onclick=()=>{let r=writingReview(field.value);box.replaceChildren();let p=document.createElement('p');p.textContent=r.words+' palabras · '+r.sentences+' segmentos de frase. '+(r.hints.length?r.hints.length+' posibles puntos para revisar.':'No se encontraron las interferencias de esta lista; no garantiza que el texto sea correcto.');box.append(p);for(let q of r.hints){let d=document.createElement('p');d.textContent='«'+q.found+'» → '+q.suggest+'. '+q.why;box.append(d)}let end=document.createElement('p');end.textContent='Revisión final: comprueba tiempos verbales, concordancia, conectores, claridad y todos los datos antes de guardar.';box.append(end)};scrollTo(0,0)
}

// Local evidence-based habit dashboard. No push notifications, payments or leaderboards.
function habitModel(now=new Date()){
 let d=new Set(),add=t=>{if(Number.isSafeInteger(t)&&t>0&&t<=now.getTime())d.add(studyDate(t))}
 for(let r of analytics.records){if(r.ms>0){if(r.days&&Object.keys(r.days).length){for(let [k,v] of Object.entries(r.days))if(v>0&&k<=studyDate(now))d.add(k)}else add(r.updated)}}
 for(let a of recallData.attempts)if(a.end)add(a.end)
 for(let a of languageData.rounds)if(a.end)add(a.end)
 for(let a of oral.attempts)if(a.end)add(a.end)
 for(let a of checkpoints.attempts)if(a.end)add(a.end)
 for(let a of diagnostic.attempts)if(a.finished)add(a.finished)
 for(let a of advancedData.attempts)if(a.end&&a.answers.some(v=>v!==null))add(a.end)
 let recent=Array.from({length:7},(_,i)=>{let x=new Date(now);x.setDate(x.getDate()-6+i);let date=studyDate(x);return {date,active:d.has(date)}}),today=studyDate(now),cursor=new Date(now)
 if(!d.has(today))cursor.setDate(cursor.getDate()-1)
 let streak=0;while(streak<3660&&d.has(studyDate(cursor))){streak++;cursor.setDate(cursor.getDate()-1)}
 let count=titles.filter((_,i)=>done(i)).length,completedRounds=recallData.attempts.filter(a=>a.end).length+languageData.rounds.filter(a=>a.end).length
 return {recent,active:recent.filter(x=>x.active).length,streak,count,completedRounds,oralScenes:new Set(oral.attempts.filter(a=>a.end).map(a=>a.scene)).size,goal:checkpoints.days,checkpoints:new Set(checkpoints.attempts.filter(a=>a.end).map(a=>a.form)).size}
}
function habitHome(){
 studyLeave();release();stopSound();clearInterval(examTick);document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0);let h=habitModel(),achievements=[['Primera jornada',h.count>=1,'Completa los seis bloques de una sesión.'],['Primera semana de contenido',h.count>=6,'Completa seis sesiones del curso.'],['Recuperación constante',h.completedRounds>=5,'Completa cinco rondas de repaso o FALA Língua.'],['Conversación en práctica',h.oralScenes>=3,'Completa tres escenarios orales distintos.'],['Evaluación continua',h.checkpoints>=4,'Termina los cuatro controles periódicos.'],['Curso completado',h.count===156,'Termina las 156 sesiones.']]
 A.innerHTML='<header><strong>Mi constancia</strong></header><button onclick="go(0)">Volver al inicio</button><h1>Metas y hábitos</h1><article><h2>Esta semana</h2><div class=studyMetrics><div><small>Días con práctica</small><b>'+h.active+'/'+h.goal+'</b></div><div><small>Racha actual</small><b>'+h.streak+' días</b></div><div><small>Sesiones completas</small><b>'+h.count+'/156</b></div></div><div class=days>'+h.recent.map(x=>'<div><small>'+new Date(x.date+'T12:00:00').toLocaleDateString('es-PE',{weekday:'short'})+'</small><b>'+(x.active?'✓':'—')+'</b></div>').join('')+'</div><p>Cuenta los días con tiempo medido o una ronda, escena o evaluación terminada. No cuenta abrir la aplicación. Si no estudias hoy, la racha puede continuar mañana; no pierdes tus competencias ni tu avance.</p><button class=cta onclick="qualityHome()">Ver plan de estudio</button> <button onclick="checkpointHome()">Cambiar meta de días</button></article><article><h2>Logros de aprendizaje</h2>'+achievements.map(([name,ok,why])=>'<div class=studyHistory><strong>'+(ok?'✓ ':'')+name+'</strong><p>'+why+' · '+(ok?'Logrado':'Pendiente')+'</p></div>').join('')+'</article><article><h2>Práctica sin compromisos</h2><p>Si tienes poco tiempo, haz una ronda corta. Si puedes estudiar 45 minutos, sigue los bloques del plan. Las metas no bloquean contenido ni generan pagos.</p><button onclick="recallHome()">Repasar</button> <button onclick="languageHome()">FALA Língua</button></article>'
}

// Formative integrated assessments. Fixed original items; no paid API or automatic oral grading.
const advancedKey='falaAdvanced1'
const advancedForms=[
{title:'Fundamentos · Vida universitaria',type:'integral',minutes:45,week:6,items:[
[0,0,'¿Qué estudia la persona que vive en Lima?',['Medicina','Direito','Arquitetura'],0,'Estudo medicina.'],
[0,5,'¿De dónde es Clara?',['São Paulo','Recife','Lima'],1,'Sou de Recife.'],
[0,11,'¿A qué hora será la clase?',['Às sete','Às oito','Às nove'],2,'Às nove da manhã.'],
[0,23,'¿En qué día acuerdan encontrarse?',['Na sexta','Na terça','No domingo'],0,'Combinado, até sexta.'],
[1,'AVISO: A biblioteca abre às sete da manhã. Às segundas-feiras, fecha às cinco; nos outros dias úteis, às seis.','¿A qué hora cierra el martes?',['Às cinco','Às seis','Às sete'],1,'Los demás días útiles cierra a las seis.'],
[1,'AVISO: A biblioteca abre às sete da manhã. Às segundas-feiras, fecha às cinco; nos outros dias úteis, às seis.','¿Qué día tiene horario distinto?',['Terça','Quarta','Segunda'],2,'Às segundas-feiras.'],
[1,'Marta mora em Salvador e trabalha em uma escola. Aos sábados, visita a família e não trabalha.','¿Dónde vive Marta?',['Em Salvador','Em Recife','Em uma escola'],0,'Morar em indica residencia.'],
[1,'Marta mora em Salvador e trabalha em uma escola. Aos sábados, visita a família e não trabalha.','¿Qué hace el sábado?',['Trabalha','Visita a família','Estuda na escola'],1,'Aos sábados visita a família.'],
[2,null,'Eu ___ estudante.',['és','são','sou'],2,'Eu sou.'],
[2,null,'Eles ___ na sala.',['estão','está','estamos'],0,'Ellos: estão.'],
[2,null,'Vou ___ biblioteca.',['em','à','ao'],1,'A + a = à.'],
[2,null,'Minha irmã ___ vinte anos.',['tenho','têm','tem'],2,'Ela tem.'],
[3,null,'«Perto» significa…',['Cerca','Tarde','Lejos'],0,'Perto = cerca.'],
[3,null,'«Quarta-feira» es…',['Jueves','Miércoles','Martes'],1,'Quarta-feira = miércoles.'],
[3,null,'«Sobrenome» indica…',['Ciudad','Profesión','Apellido'],2,'Sobrenome = apellido.'],
[3,null,'«De manhã» significa…',['Por la mañana','Por la noche','Al mediodía'],0,'Manhã = mañana.']
],writing:'Redacta un mensaje de 40–60 palabras a un compañero ficticio: preséntate, explica qué estudias, confirma día y hora de una reunión y formula una pregunta.',oral:'Habla durante 1–2 minutos: presenta a una persona ficticia, explica dónde vive y cómo llega a la universidad. Después confirma una hora alternativa.',criteria:['Incluí presentación, estudios, fecha, hora y pregunta','Usé frases claras y revisé concordancia básica','Presenté a la persona y expliqué su trayecto','Confirmé una alternativa con habla comprensible']},
{title:'Consolidación · Organizar una jornada',type:'integral',minutes:45,week:13,items:[
[0,35,'¿Qué gasto se paga aparte?',['A internet','A luz','O aluguel'],1,'A luz é paga à parte.'],
[0,41,'¿Qué sabor sustituyó al de naranja?',['Limão','Maçã','Manga'],2,'Pode ser de manga?'],
[0,53,'¿Cuánto duró la pausa?',['Dez minutos','Vinte minutos','Uma hora'],0,'Tive dez minutos para almoçar.'],
[0,71,'¿Quién entregó las anotaciones?',['O professor','Uma colega','O motorista'],1,'Uma colega me passou as anotações.'],
[1,'O treinamento será na sala 12, das 14h às 16h. Quem precisar sair antes deve avisar a equipe. Não haverá intervalo previsto.','¿Qué debe hacer quien se retire antes?',['Cancelar a inscrição','Esperar o intervalo','Avisar a equipe'],2,'Deve avisar a equipe.'],
[1,'O treinamento será na sala 12, das 14h às 16h. Quem precisar sair antes deve avisar a equipe. Não haverá intervalo previsto.','¿Cuánto dura el entrenamiento?',['Duas horas','Uma hora','Três horas'],0,'De 14h a 16h.'],
[1,'Pedro ia sempre a pé para o trabalho, mas mudou de bairro. Agora pega o metrô porque é mais rápido.','¿Por qué utiliza ahora el metro?',['Porque é mais barato','Porque é mais rápido','Porque trabalha em casa'],1,'Porque é mais rápido.'],
[1,'Pedro ia sempre a pé para o trabalho, mas mudou de bairro. Agora pega o metrô porque é mais rápido.','¿Cómo iba antes?',['De carro','De metrô','A pé'],2,'Ia sempre a pé.'],
[2,null,'Ontem nós ___ cedo.',['chegamos','chegarão','chegava'],0,'Chegamos en contexto de ayer es pretérito.'],
[2,null,'Quando criança, ela ___ perto do parque.',['morará','morava','mora amanhã'],1,'Morava expresa hábito pasado.'],
[2,null,'Perdi o ônibus, ___ cheguei atrasado.',['embora','mas não','por isso'],2,'Por isso expresa consecuencia.'],
[2,null,'Amanhã eu ___ o documento.',['vou entregar','entreguei','entregava ontem'],0,'Vou entregar expresa futuro.'],
[3,null,'«À parte» significa…',['En la misma cuenta','Por separado','De inmediato'],1,'Pago à parte = pago por separado.'],
[3,null,'«De repente» significa…',['Con calma','Con frecuencia','De pronto'],2,'De repente = de pronto.'],
[3,null,'«Anotações» son…',['Apuntes','Horario','Inscripciones'],0,'Anotações = apuntes.'],
[3,null,'«Combinado» en un diálogo expresa…',['Una protesta','Un acuerdo','Una duda'],1,'Combinado confirma un acuerdo.']
],writing:'Escribe 70–90 palabras explicando un retraso ficticio, qué sucedió antes y después, y una nueva propuesta de horario. Usa causa, consecuencia y contraste.',oral:'Narra una jornada ficticia pasada, compara con tu rutina actual y negocia un cambio de hora; 2 minutos.',criteria:['Expliqué la causa, la secuencia y la propuesta','Usé pasado, futuro y conectores coherentes','Narré hechos y contrasté rutinas','Negocié un cambio con claridad']},
{title:'Intermedio · Comunicación formal',type:'integral',minutes:45,week:20,items:[
[0,77,'¿Cambió la unidad de trabajo?',['Não, continua igual','Mudou para a biblioteca','Sim, para a unidade central'],2,'Agora é na unidade central.'],
[0,83,'¿Qué documento solicita?',['Declaração de matrícula','Comprovante de pagamento','Carteira de identidade'],0,'Preciso de uma declaração de matrícula.'],
[0,95,'¿Qué desventaja tiene el programa elegido?',['É menos flexível','É mais caro','Tem menos prática'],1,'É, mas oferece mais prática.'],
[0,101,'¿Quién consultará con coordinación?',['O motorista','A secretaria','A pessoa que vai falar com a coordenação'],2,'Vou falar com a coordenação.'],
[1,'Prezada equipe, solicito a confirmação do recebimento dos documentos enviados ontem. Caso falte algum comprovante, peço que me informem até sexta.','¿Cuál es la solicitud principal?',['Confirmar o recebimento','Enviar um relatório','Cancelar a inscrição'],0,'Solicito a confirmação do recebimento.'],
[1,'Prezada equipe, solicito a confirmação do recebimento dos documentos enviados ontem. Caso falte algum comprovante, peço que me informem até sexta.','¿Qué debe ocurrir si falta un comprobante?',['Esperar o próximo mês','Informar até sexta','Cancelar o envio'],1,'Caso falte… me informem até sexta.'],
[1,'A proposta foi aprovada parcialmente. O grupo poderá utilizar o espaço, desde que termine a atividade antes das 18h e deixe a sala organizada.','¿Bajo qué condiciones se autoriza?',['Sem horário definido','Somente com autorização nova','Terminar antes das 18h e organizar a sala'],2,'Desde que introduce condición.'],
[1,'A proposta foi aprovada parcialmente. O grupo poderá utilizar o espaço, desde que termine a atividade antes das 18h e deixe a sala organizada.','¿La aprobación es total?',['Não, é parcial','Sim, é total','Não houve aprovação'],0,'Aprovada parcialmente.'],
[2,null,'Espero que vocês ___ a mensagem.',['receberam','recebam','receberão'],1,'Esperar que requiere subjuntivo.'],
[2,null,'Se eu pudesse, ___ mais tempo.',['tenho','tive','teria'],2,'Teria en hipótesis.'],
[2,null,'O formulário foi ___ pela equipe.',['preenchido','preencher','preenche'],0,'Participio en voz pasiva.'],
[2,null,'Quando você ___ o horário, avise-me.',['soube','souber','sabe ontem'],1,'Futuro de subjuntivo.'],
[3,null,'«Recebimento» significa…',['Plazo','Reembolso','Recepción'],2,'Recebimento = recepción.'],
[3,null,'«Comprovante» es…',['Documento que acredita algo','Pregunta','Horario'],0,'Comprovante = comprobante.'],
[3,null,'«Agradeço pela ajuda» expresa…',['Reproche','Agradecimiento','Petición de pago'],1,'Agradeço = agradezco.'],
[3,null,'«Desde que» en una autorización indica…',['Tiempo pasado','Contraste','Condición'],2,'Desde que = con tal de que.']
],writing:'Redacta un correo formal de 90–120 palabras: solicita un documento, explica una condición o plazo, pide confirmación y utiliza una despedida adecuada.',oral:'Defiende la elección de un programa académico ficticio frente a otro. Menciona dos ventajas, una limitación y cómo responderías si cambia el horario.',criteria:['El correo comunica solicitud, plazo y cierre','El registro formal y los conectores son adecuados','Argumenté dos ventajas y una limitación','Respondí a un cambio sin leer el modelo']},
{title:'Avanzado · Comunicación académica',type:'integral',minutes:45,week:26,items:[
[0,134,'¿Qué comparó el estudio?',['Duas formas de revisão','Duas universidades','Dois horários'],0,'Comparou duas formas de revisão.'],
[0,140,'¿Qué experiencia afirma aportar?',['Atendimento em um hospital','Organização de oficinas para estudantes','Uma pesquisa concluída'],1,'Organizei oficinas para estudantes.'],
[0,146,'¿Qué dato permaneció igual?',['O local','O auditório','O horário'],2,'Continua às três da tarde.'],
[0,155,'¿Qué hará si cambia la entrevista?',['Confirmar o horário e reorganizar a agenda','Cancelar o curso','Viajar imediatamente'],0,'Vou confirmar o horário e reorganizar a agenda.'],
[1,'O levantamento incluiu dois grupos com diferentes rotinas de estudo. Embora um grupo tenha apresentado melhor resultado, não foi possível controlar todas as diferenças entre os participantes.','¿Qué limitación menciona?',['Não houve comparação','Não se controlaram todas as diferenças','Os dois grupos eram iguais'],1,'Não foi possível controlar todas as diferenças.'],
[1,'O levantamento incluiu dois grupos com diferentes rotinas de estudo. Embora um grupo tenha apresentado melhor resultado, não foi possível controlar todas as diferenças entre os participantes.','¿Qué conclusión sería prudente?',['A causa foi comprovada','O resultado não existe','Houve diferença, mas há limitações'],2,'La diferencia no permite inferir por sí sola causalidad.'],
[1,'A comissão recomendou que a atividade fosse mantida, contanto que os responsáveis apresentassem um plano de acompanhamento. O parecer será revisto após três meses.','¿Qué condición establece el comité?',['Apresentar um plano de acompanhamento','Reduzir o número de participantes','Suspender a atividade'],0,'Contanto que expresa condición.'],
[1,'A comissão recomendou que a atividade fosse mantida, contanto que os responsáveis apresentassem um plano de acompanhamento. O parecer será revisto após três meses.','¿Cuándo se revisará el dictamen?',['Na próxima semana','Após três meses','No fim do ano'],1,'Após três meses.'],
[2,null,'Se tivéssemos revisado antes, ___ menos dúvidas.',['temos','tínhamos ontem','teríamos tido'],2,'Condicional compuesto.'],
[2,null,'É possível que os resultados ___ diferentes.',['sejam','são','foram'],0,'Possível que requiere subjuntivo.'],
[2,null,'Os dados ___ coletados ontem.',['foi','foram','ser'],1,'Datos plural: foram coletados.'],
[2,null,'Por mais que ___, ainda há questões pendentes.',['estudou','estuda ontem','estude'],2,'Por mais que + subjuntivo.'],
[3,null,'«Parecer» en contexto institucional significa…',['Informe u opinión técnica','Cita médica','Pago'],0,'Parecer: opinión técnica.'],
[3,null,'«Contanto que» significa…',['A pesar de','Con tal de que','Desde ayer'],1,'Introduce condición.'],
[3,null,'«Levantamento» en contexto académico es…',['Una siesta','Una conclusión definitiva','Una recopilación o estudio'],2,'Levantamento: recopilación.'],
[3,null,'«Após» significa…',['Después de','Antes de','Al mismo tiempo'],0,'Após = después.']
],writing:'Redacta un resumen académico de 120–150 palabras sobre un estudio ficticio: objetivo, hallazgo, limitación y conclusión prudente. No atribuyas causalidad sin evidencia.',oral:'Expón un balance de aprendizaje de 2–3 minutos y responde una repregunta sobre qué información falta para justificar una conclusión.',criteria:['Incluí objetivo, hallazgo, limitación y conclusión','Utilicé conectores y conservé la incertidumbre','Presenté el balance con una secuencia clara','Contesté la repregunta sin inventar datos']}
]
const clinicalStations=[
 ['Localización de una molestia',104,'A pessoa relata que a dor fica no ombro esquerdo. Não informou outros detalhes sobre a intensidade.','¿Dónde refiere la molestia?',['Ombro esquerdo','Ombro direito','Braço direito'],0,'Ombro, lado esquerdo.','¿Qué detalle falta?',['Localização','Intensidade','Lado'],1,'A intensidade não foi informada.','Pregunta por la descripción de la molestia sin sugerir una causa.','Como você descreveria essa dor?','Resume con atribución y deja clara la información no aportada.'],
 ['Cronología del relato',110,'A pessoa informou que a sensação começou há três dias. Disse que vai e volta, sem confirmar um horário preciso de início.','¿Cuándo empezó?',['Há uma semana','Hoje','Há três dias'],2,'Começou há três dias.','¿Cómo describe la continuidad?',['Intermitente','Constante','Sem informação'],0,'Vai e volta.','Confirma la cronología mediante una pregunta abierta.','Quando percebeu essa sensação pela primeira vez?','Redacta un resumen cronológico sin añadir una hora exacta.'],
 ['Escucha abierta',116,'A pessoa descreve uma sensação estranha. A entrevista ainda está em andamento; não há conclusão informada.','¿Cómo describe la sensación?',['Uma sensação de frio','Parece que tudo gira','Uma pressão no braço'],1,'Parece que tudo gira.','¿Qué conclusión permite el relato?',['Um diagnóstico confirmado','Uma causa estabelecida','A descrição da sensação'],2,'Solo recoge la descripción.','Pide que la persona describa con sus propias palabras lo que siente.','Como você descreveria o que está sentindo?','Escribe una nota que distinga relato y conclusión no establecida.'],
 ['Pase de información',122,'A pessoa relata cansaço desde segunda-feira. A qualidade do sono não consta no trecho do relato apresentado.','¿Cuál es el relato principal?',['Cansaço','Dor no ombro','Falta de apetite'],0,'A pessoa relata que está cansada.','¿Qué dato falta?',['Dia de início','Qualidade do sono','Queixa referida'],1,'O sono não consta.','Comunica el resumen a un compañero y menciona un dato pendiente.','A pessoa relata cansaço desde segunda-feira; o sono não foi informado.','Redacta una nota breve con fuente, inicio y dato faltante.'],
 ['Coordinación de turno',77,'O aviso recebido indica que o plantão passou de sábado para domingo na unidade central, às sete. O responsável deve confirmar o recebimento.','¿Qué día será el turno?',['Sábado','Segunda','Domingo'],2,'Passou para domingo.','¿Qué debe confirmar el destinatario?',['O recebimento do aviso','Um novo local','O pagamento'],0,'Deve confirmar o recebimento.','Repite fecha, unidad y hora y pregunta si hay otra modificación pendiente.','Confirmo domingo, às sete, na unidade central. Há outra alteração?','Escribe el aviso sin introducir cambios que no se comunicaron.'],
 ['Documentación académica',83,'A declaração solicitada será preparada em dois dias úteis. O formulário já foi preenchido.','¿Cuál es el plazo?',['Uma semana','Dois dias úteis','Dois meses'],1,'Fica pronto em dois dias úteis.','¿Qué acción ya se realizó?',['A entrega do documento','A retirada da declaração','O preenchimento do formulário'],2,'O formulário já foi preenchido.','Solicita confirmación de la fecha de entrega en forma cortés.','Poderia confirmar a data de entrega da declaração?','Redacta una solicitud formal con el documento y plazo comunicado.'],
 ['Entrevista de formación',140,'O candidato relata uma experiência de organização de oficinas para estudantes. O programa pede que explique o que aprendeu em equipe.','¿Qué experiencia aporta?',['Organização de oficinas','Gestão de um laboratório','Publicação de um artigo'],0,'Organizei oficinas para estudantes.','¿Qué debe explicar además?',['O preço das oficinas','O que aprendeu em equipe','O diagnóstico de um paciente'],1,'O programa pede que explique o aprendizado em equipe.','Presenta una experiencia ficticia y un aprendizaje concreto.','Organizei oficinas com colegas e aprendi a dividir responsabilidades.','Redacta una respuesta con contexto, contribución y aprendizaje.'],
 ['Comunicación de un seminario',146,'O seminário será no auditório central, às três da tarde. A coordenação ainda não informou se haverá transmissão online.','¿Qué ubicación nueva se informó?',['Biblioteca','Sala de aula','Auditório central'],2,'Agora será no auditório central.','¿Qué información sigue pendiente?',['Transmissão online','Horário','Local'],0,'A transmissão online não foi informada.','Confirma los datos y solicita información sobre la transmisión sin asumirla.','Confirmo o auditório central às três. Haverá transmissão online?','Escribe un mensaje de actualización con los datos y la pregunta pendiente.']
]
const clinicalChoices=[
 [['A dor é sempre intensa, certo?','Você sente dor no braço direito, não é?'],['«Ombro esquerdo» significa…',['Hombro izquierdo','Codo izquierdo','Hombro derecho'],0,'Ombro = hombro; esquerdo = izquierdo.']],
 [['Começou ontem às oito, certo?','Você não sente mais nada, não é?'],['«Vai e volta» expresa…',['Una sensación constante','Una sensación que reaparece','Una hora confirmada'],1,'La expresión indica intermitencia.']],
 [['Você está descrevendo dor no peito, certo?','Então já sabemos o que está causando isso?'],['«Parece que tudo gira» contiene…',['Un diagnóstico','Una indicación terapéutica','Una descripción subjetiva'],2,'Parece que indica una descripción percibida.']],
 [['A pessoa está cansada porque dormiu mal.','O sono está normal e o cansaço começou hoje.'],['«A pessoa relata» sirve para…',['Atribuir información a quien la comunica','Confirmar automáticamente el dato','Especificar un horario'],0,'Relatar indica la fuente del dato.']],
 [['Confirmo sábado, às sete, na unidade central.','Confirmo domingo, às oito, na mesma unidade.'],['«Passou de sábado para domingo» expresa…',['Una cancelación definitiva','Un cambio de día','Un cambio de precio'],1,'Passou de… para… expresa un cambio.']],
 [['A declaração ficou pronta ontem, certo?','Entreguem o documento em dois meses.'],['«Dias úteis» se refiere a…',['Todos los días calendario','Días feriados','Días hábiles'],2,'Úteis en este contexto significa hábiles.']],
 [['Tenho experiência em todas as áreas, sem exemplos.','Organizei oficinas, mas não conversei com ninguém.'],['«Gostaria de aprender com a equipe» expresa…',['Un deseo formulado con cortesía','Una prohibición','Un hecho pasado'],0,'Gostaria suaviza y expresa deseo.']],
 [['Confirmo o seminário na biblioteca às três.','Confirmo que a transmissão online ocorrerá às três.'],['«O horário continua às três» significa…',['El horario cambió a las cuatro','La hora permanece igual','El seminario fue cancelado'],1,'Continua indica que se mantiene.']]
]
clinicalStations.forEach(([title,idx,passage,q1,o1,k1,why1,q2,o2,k2,why2,oral,model,writing],i)=>{
 let choice=[model,...clinicalChoices[i][0]],shift=i%3;choice=choice.slice(shift).concat(choice.slice(0,shift))
 advancedForms.push({title,type:'clínico',minutes:12,week:null,items:[[0,idx,q1,o1,k1,why1],[1,passage,q2,o2,k2,why2],[2,null,'¿Qué formulación cumple la misión de comunicación? '+oral,choice,(3-shift)%3,'La respuesta de referencia conserva el objetivo de comunicación sin inventar datos.'],[3,null,...clinicalChoices[i][1]]],writing,oral,criteria:['Registré los datos requeridos y su fuente','No añadí información no confirmada','Cumplí la misión oral y me hice entender','Mantuve claridad, respeto y precisión']})
})
// Rotate options consistently per form to avoid a fixed sequence. Saved indices remain stable.
const advancedRotation=[1,2,0,1,0,2,2,1,0,2,1,1,0,2,0,1]
advancedForms.forEach((f,i)=>f.items.forEach((q,j)=>{let n=advancedRotation[(j+i*3)%16],opts=q[3];q[3]=opts.slice(n).concat(opts.slice(0,n));q[4]=(q[4]-n+3)%3}))
let advancedData={version:1,attempts:[]},advancedTimer=null
function validAdvanced(x){return !!(x?.version===1&&Array.isArray(x.attempts)&&x.attempts.length<=120&&x.attempts.every(a=>a&&Number.isInteger(a.form)&&a.form>=0&&a.form<advancedForms.length&&Number.isSafeInteger(a.start)&&a.start>0&&a.start<8640000000000000&&Number.isSafeInteger(a.end)&&a.end>=0&&(!a.end||a.end>=a.start)&&Array.isArray(a.answers)&&a.answers.length===advancedForms[a.form].items.length&&a.answers.every(v=>v===null||[0,1,2].includes(v))&&typeof a.text==='string'&&a.text.length<=5000&&typeof a.spoken==='boolean'&&Array.isArray(a.self)&&a.self.length===4&&a.self.every(v=>v===null||[0,1,2].includes(v))))}
try{let v=JSON.parse(falaStorage.getItem(advancedKey));if(validAdvanced(v))advancedData=v}catch{}
function advancedSave(){try{falaStorage.setItem(advancedKey,JSON.stringify(advancedData))}catch{let e=document.getElementById('advancedNotice');if(e)e.textContent='No se pudo guardar. Exporta un respaldo.'}}
function advancedStop(){clearInterval(advancedTimer);advancedTimer=null}
function advancedLeft(a,now=Date.now()){return Math.max(0,Math.ceil((a.start+advancedForms[a.form].minutes*60000-now)/1000))}
function advancedSettle(a,now=Date.now()){if(!a.end&&advancedLeft(a,now)===0){a.end=a.start+advancedForms[a.form].minutes*60000;advancedSave()}return !!a.end}
function advancedScore(a){let f=advancedForms[a.form],skills=[0,0,0,0],max=[0,0,0,0];f.items.forEach((q,j)=>{max[q[0]]++;if(a.answers[j]===q[4])skills[q[0]]++});return {skills,max,total:skills.reduce((s,v)=>s+v,0),maxTotal:f.items.length,self:a.self.every(v=>v!==null)?a.self.reduce((s,v)=>s+v,0):null}}
function advancedReport(){return {format:'FALA Evaluación integral',version:1,exportedAt:new Date().toISOString(),attempts:advancedData.attempts.filter(a=>a.end).map(a=>({form:advancedForms[a.form].title,type:advancedForms[a.form].type,finishedAt:new Date(a.end).toISOString(),elapsedMs:a.end-a.start,...advancedScore(a)}))}}
function advancedExport(){let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(advancedReport(),null,2)],{type:'application/json'}));a.href=u;a.download='FALA-Evaluaciones-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function advancedHome(){
 studyLeave();release();stopSound();clearInterval(examTick);document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0);advancedData.attempts.forEach(a=>advancedSettle(a))
 let active=advancedData.attempts.find(a=>!a.end),history=advancedData.attempts.filter(a=>a.end).slice().reverse()
 A.innerHTML='<header><strong>FALA · Evaluación integral</strong></header><button onclick="go(0)">Volver al inicio</button><h1>Simulacros y estaciones clínicas</h1><article><p>El tiempo sigue aunque cierres la aplicación. Las respuestas se guardan al seleccionarlas. Al entregar o vencer el tiempo se bloquea el intento. La nota objetiva y la autoevaluación oral/escrita se muestran por separado.</p><p>Los audios se reproducen desde los recursos de FALA. No comparten grabaciones ni escribas datos de pacientes reales. Son pruebas formativas, no acreditación lingüística ni clínica.</p>'+(active?'<button class=cta onclick="advancedResume()">Retomar evaluación activa</button>':'')+'</article><h2>Simulacros integrales</h2>'+advancedList('integral',active)+'<h2>Estaciones de comunicación clínica</h2><p>Practica entrevista, atribución de información y comunicación en equipo, sin diagnóstico ni tratamiento.</p>'+advancedList('clínico',active)+'<article><div class=studyStatTop><h2>Historial de evaluaciones</h2><button onclick="advancedExport()">Exportar informe</button></div>'+(history.length?history.map(a=>{let s=advancedScore(a);return '<button class=row onclick="advancedResult('+advancedData.attempts.indexOf(a)+')">'+advancedForms[a.form].title+' · '+s.total+'/'+s.maxTotal+' · '+new Date(a.end).toLocaleDateString('es-PE')+'</button>'}).join(''):'<p>Aún no hay intentos entregados.</p>')+'</article>'
}
function advancedList(type,active){return advancedForms.map((f,i)=>{if(f.type!==type)return '';let attempts=advancedData.attempts.filter(a=>a.form===i&&a.end);return '<article><h3>'+f.title+'</h3><p>'+f.minutes+' min · '+f.items.length+' preguntas objetivas · escritura y expresión oral'+(f.week?' · recomendado tras semana '+f.week:'')+(attempts.length?' · '+attempts.length+' intentos cerrados':'')+'</p><button class=cta onclick="advancedBegin('+i+')" '+(active?'disabled':'')+'>Iniciar</button></article>'}).join('')}
function advancedBegin(form){if(advancedData.attempts.some(a=>!advancedSettle(a)))return advancedResume();if(advancedData.attempts.length>=120){alert('Límite de historial alcanzado. Exporta tu respaldo.');return}let f=advancedForms[form],a={form,start:Date.now(),end:0,answers:f.items.map(()=>null),text:'',spoken:false,self:[null,null,null,null]};advancedData.attempts.push(a);advancedSave();advancedPage(advancedData.attempts.length-1,0)}
function advancedResume(){let i=advancedData.attempts.findIndex(a=>!advancedSettle(a));if(i<0)return advancedHome();let a=advancedData.attempts[i],j=a.answers.findIndex(v=>v===null);advancedPage(i,j<0?a.answers.length:j)}
function advancedGuard(i){let a=advancedData.attempts[i];if(!a||advancedSettle(a)){advancedResult(i);return false}return true}
function advancedPage(i,j){
 release();stopSound();let a=advancedData.attempts[i],f=advancedForms[a.form],n=f.items.length;if(!advancedGuard(i))return
 let q=f.items[j],writing=j===n,oral=j===n+1
 A.innerHTML='<header><strong>'+f.title+'</strong><small id=advancedClock></small></header><button onclick="advancedHome()">Guardar y salir</button><article><progress max="'+(n+2)+'" value="'+(j+1)+'"></progress><p>'+a.answers.filter(v=>v!==null).length+'/'+n+' preguntas respondidas · '+(writing?'Escritura':oral?'Expresión oral':'Pregunta '+(j+1))+'</p><div id=advancedBody></div><div class=line><button id=advancedPrev '+(j===0?'disabled':'')+'>Anterior</button><button class=cta id=advancedNext>'+(oral?'Entregar evaluación':'Siguiente')+'</button></div><p id=advancedNotice role=status></p></article>'
 let body=document.getElementById('advancedBody')
 if(q){let h=document.createElement('h2');h.textContent=q[2];body.append(h);if(q[0]===0){let b=document.createElement('button');b.textContent='Escuchar audio';b.onclick=()=>say(classData(q[1]).audio);body.append(b)}else if(q[0]===1){let p=document.createElement('p');p.lang='pt-BR';p.textContent=q[1];body.append(p)}q[3].forEach((v,k)=>{let l=document.createElement('label'),r=document.createElement('input');r.type='radio';r.name='advanced';r.checked=a.answers[j]===k;r.onchange=()=>{if(advancedGuard(i)){a.answers[j]=k;advancedSave()}};l.append(r,document.createTextNode(' '+v));body.append(l)})}
 else if(writing){let p=document.createElement('p');p.textContent=f.writing;let t=document.createElement('textarea');t.rows=8;t.maxLength=5000;t.setAttribute('aria-label','Producción escrita');t.value=a.text;t.oninput=()=>{if(advancedGuard(i)){a.text=t.value;advancedSave()}};body.append(p,t)}
 else{let p=document.createElement('p');p.textContent=f.oral;body.append(p);body.insertAdjacentHTML('beforeend',recorder+'<label><input id=advancedSpoken type=checkbox> Realicé la consigna oral en voz alta</label><p>La grabación es opcional (máximo 90 segundos por toma); para una consigna más larga puedes hablar sin grabar o hacer varias tomas. No se conserva al cambiar de pantalla salvo que la descargues. La calidad se autoevalúa después de entregar.</p>');let c=body.querySelector('#advancedSpoken');c.checked=a.spoken;c.onchange=()=>{if(advancedGuard(i)){a.spoken=c.checked;advancedSave()}}}
 document.getElementById('advancedPrev').onclick=()=>advancedPage(i,j-1)
 document.getElementById('advancedNext').onclick=()=>{if(!advancedGuard(i))return;if(!oral)return advancedPage(i,j+1);if(!confirm('¿Entregar? Las preguntas sin responder valen cero; se bloqueará este intento.'))return;a.end=Date.now();advancedSave();advancedResult(i)}
 function tick(){if(!advancedGuard(i))return;let t=advancedLeft(a);document.getElementById('advancedClock').textContent='Restante '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
 advancedTimer=setInterval(tick,1000);tick();scrollTo(0,0)
}
function advancedResult(i){
 release();stopSound();let a=advancedData.attempts[i];if(!a)return advancedHome();if(!a.end)return advancedPage(i,0);let f=advancedForms[a.form],s=advancedScore(a),prior=advancedData.attempts.filter(x=>x!==a&&x.form===a.form&&x.end&&x.end<=a.end).sort((x,y)=>y.end-x.end)[0],names=['Escucha','Lectura','Lengua y estructura','Vocabulario / comunicación']
 if(!a.text.trim()){a.self[0]=0;a.self[1]=0}if(!a.spoken){a.self[2]=0;a.self[3]=0}advancedSave()
 A.innerHTML='<header><strong>Resultado · '+f.title+'</strong></header><button onclick="advancedHome()">Volver al historial</button><h1>'+s.total+'/'+s.maxTotal+' puntos objetivos</h1><article>'+(prior?'<p>Intento previo del mismo formulario: '+advancedScore(prior).total+'/'+s.maxTotal+'. La familiaridad con las preguntas puede influir.</p>':'')+'<p>Tiempo transcurrido: '+Math.ceil((a.end-a.start)/60000)+' min. Las preguntas en blanco no puntúan.</p>'+s.skills.map((v,j)=>'<div class=studyStat><b>'+names[j]+' · '+v+'/'+s.max[j]+'</b><progress max="'+s.max[j]+'" value="'+v+'"></progress></div>').join('')+'</article><article><h2>Autoevaluación separada (0–8)</h2><p>0 = no realizado · 1 = parcial · 2 = completo. No es una calificación automática de tu voz o escritura.</p><div id=advancedRubric></div><p id=advancedSelf role=status></p></article><article><h2>Mi producción escrita</h2><p id=advancedWrittenPrompt></p><p id=advancedWrittenText></p><div id=advancedWrittenReview></div><small>La comprobación de ortografía es local y orientativa, no una nota semántica.</small></article><article><h2>Revisión de respuestas</h2><div id=advancedFeedback></div></article>'
 let rub=document.getElementById('advancedRubric'),msg=document.getElementById('advancedSelf'),feedback=document.getElementById('advancedFeedback')
 document.getElementById('advancedWrittenPrompt').textContent=f.writing;document.getElementById('advancedWrittenText').textContent=a.text||'No se entregó texto.';let wr=writingReview(a.text),review=document.getElementById('advancedWrittenReview'),count=document.createElement('p');count.textContent=wr.words+' palabras · '+wr.hints.length+' posibles puntos ortográficos o de interferencia para revisar.';review.append(count);for(let h of wr.hints){let p=document.createElement('p');p.textContent=h.found+' → '+h.suggest+'. '+h.why;review.append(p)}
 function paint(){let s=advancedScore(a);msg.textContent=s.self===null?'Falta completar la autoevaluación.':'Autoevaluación: '+s.self+'/8. Nota objetiva: '+s.total+'/'+s.maxTotal+'.'}
 f.criteria.forEach((v,j)=>{let l=document.createElement('label'),sel=document.createElement('select');l.append(document.createTextNode(v+' '));for(let [k,t] of [['','Selecciona'],['0','0'],['1','1'],['2','2']]){let o=document.createElement('option');o.value=k;o.textContent=t;sel.append(o)}sel.value=a.self[j]===null?'':String(a.self[j]);sel.disabled=j<2?!a.text.trim():!a.spoken;sel.onchange=()=>{a.self[j]=sel.value===''?null:Number(sel.value);advancedSave();paint()};l.append(sel);rub.append(l)});paint()
 f.items.forEach((q,j)=>{let d=document.createElement('details'),sum=document.createElement('summary'),p=document.createElement('p');sum.textContent=(a.answers[j]===q[4]?'Correcta · ':'Revisar · ')+q[2];p.textContent='Tu respuesta: '+(a.answers[j]===null?'Sin responder':q[3][a.answers[j]])+' · Referencia: '+q[3][q[4]]+'. '+q[5];d.append(sum,p);if(q[0]===0){let b=document.createElement('button');b.textContent='Escuchar nuevamente';b.onclick=()=>say(classData(q[1]).audio);d.append(b)}else if(q[0]===1){let t=document.createElement('p');t.textContent=q[1];t.lang='pt-BR';d.append(t)}feedback.append(d)});scrollTo(0,0)
}

if(document.documentElement)initAppearance()
go()

function validatePortableRecord(data){
 try{
 const validators={falaAssessment1:Academy.validSummary,falaSpeaking1:Lab.valid,falaTests:validTests,falaStories:validStories,falaProfile:validProfile,falaMed:validMed,falaG:validG,falaMemory1:validMemory,falaAnalytics1:validAnalytics,falaDiagnostic1:validDiagnostic,falaCheckpoints1:validCheckpoints,falaOral1:validOral,falaRecall1:validRecall,falaLanguage1:validLanguage,falaAdvanced1:validAdvanced};
 for(const [key,validate] of Object.entries(validators))if(key in data&&!validate(JSON.parse(data[key])))return false;
 return true;
 }catch{return false}
}

function voiceHistoryHome(){
 studyLeave();stopSound();release();clearInterval(examTick);document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0);
 A.innerHTML='<header><strong>FALA · Mi voz</strong></header><button onclick="go(2)">Volver a progreso</button><h1>Historial de grabaciones</h1>';
 window.FALA_VOICE.render(A)
}
function personalInsightsHome(){
 studyLeave();stopSound();release();clearInterval(examTick);document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0);
 const info=window.FALA_INSIGHTS.model(analytics.records,dur,Date.now(),checkpoints.days);
 const fmt=ms=>ms==null?'Sin medición':studyHrs(ms),pct=(n,d)=>d?Math.round(n/d*100)+' %':'Sin datos';
 function windowCard(label,p){
  return '<article><h2>'+label+'</h2><div class=studyStatTop><strong>'+fmt(p.activeMs)+' activos</strong><span>'+p.activeDays+' / '+p.plannedDays+' días de práctica</span></div><p>Meta orientativa: '+fmt(p.plannedMs)+' · '+pct(p.activeMs,p.plannedMs)+' del tiempo planificado.</p><progress max="'+Math.max(1,p.plannedMs)+'" value="'+Math.min(p.activeMs,p.plannedMs)+'"></progress><p>'+p.full.length+' sesiones completas medidas · '+p.partial+' parciales · '+p.uniqueBlocks+' bloques distintos completados.</p><p>Tiempo mediano de las sesiones completas: <b>'+fmt(p.medianMs)+'</b> (objetivo: 45 min).</p><p>'+p.short+' por debajo de 36 min · '+p.nearTarget+' entre 36 y 54 min · '+p.long+' por encima de 54 min.</p><p>Primeras respuestas: '+(p.accuracy===null?'Aún falta evidencia (mínimo 10).':pct(p.hits,p.evidence)+' · '+p.hits+'/'+p.evidence)+' </p></article>'
 }
 const blockRows=info.month.blocks.map(b=>'<li><b>'+blockNames[b.b]+'</b> · '+b.count+' bloques · '+fmt(b.medianMs)+' de '+fmt(b.targetMs)+' · '+(b.accuracy===null?'evidencia insuficiente':pct(b.hits,b.n)+' inicial ('+b.n+' respuestas)')+'</li>').join('');
 const dayRows=info.week.days.map(d=>'<li>'+d.date+' · '+fmt(d.ms)+' <progress aria-label="Tiempo del día" max="2700000" value="'+Math.min(d.ms,2700000)+'"></progress></li>').join('');
 const monthlyFocus=info.weak?blockNames[info.weak.b]:'avance general';
 const monthly=['Semana 1: recuperar errores y medir '+monthlyFocus+'.','Semana 2: continuar lecciones y repetir la medición con material distinto.','Semana 3: combinar transferencia y conversación; revisar los errores recurrentes.','Semana 4: revisar precisión inicial, sesiones completas y tiempos, y ajustar la meta.'];
 const plan=info.plan.map(x=>'<li><b>'+x.minutes+' min</b> · '+x.label+' <button onclick="'+x.action+'">Abrir práctica</button></li>').join('');
 const med=info.medical.map(q=>'<details><summary>'+q[0]+'</summary><p lang="pt-BR">'+q[1]+'</p><details><summary>Comparar con una respuesta posible</summary><p lang="pt-BR">'+q[2]+'</p><p>Comprueba claridad, cortesía y fidelidad a los datos. No es una pauta clínica.</p></details></details>').join('');
 A.innerHTML='<header><strong>FALA Analytics · Objetivos</strong></header><button onclick="go(2)">Volver a progreso</button><h1>Tiempo, precisión y próximos pasos</h1><p>Solo se usan los tiempos registrados por los cronómetros de los seis bloques. Las pausas no se suman; las repeticiones sí cuentan como práctica, pero no como otra sesión completada. Los otros módulos tienen sus propios históricos. Las metas son orientativas, no una nota.</p>'+windowCard('Últimos 7 días',info.week)+windowCard('Últimos 30 días',info.month)+'<article><details><summary>Tiempo por día · últimos 7 días</summary><ul>'+dayRows+'</ul></details></article><article><h2>Qué reforzar</h2><p>Para cada tipo de bloque se considera su último intento completo por lección, con mínimo cinco respuestas iniciales para estimar precisión. No se evalúa la pronunciación de forma automática.</p><ul>'+blockRows+'</ul><p>'+(info.weak?'Prioridad actual: '+blockNames[info.weak.b]+'.':'No hay evidencia suficiente de un bloque débil o las medidas iniciales superan el umbral de refuerzo.')+'</p></article><article><h2>Propuesta de próxima sesión · 45 min</h2><ol>'+plan+'</ol><p>Usa los cronómetros de las actividades que los tienen. No te quedes esperando para completar un tiempo si ya alcanzaste el objetivo educativo.</p><button onclick="qualityHome()">Ver plan semanal existente</button></article><article><h2>Orientación para las próximas 4 semanas</h2><p>'+checkpoints.days+' días de estudio por semana. Recalcula la prioridad al volver a esta pantalla; no son compromisos fijos ni sesiones completadas.</p><ol>'+monthly.map(x=>'<li>'+x+'</li>').join('')+'</ol></article><article><h2>Portugués médico · práctica de comunicación</h2><p>Ocho ejercicios adicionales con situaciones ficticias, centrados en el idioma. No introduzcas datos de pacientes reales. No cambian tus calificaciones.</p>'+med+'<button onclick="go(9)">Abrir FALA Med</button></article>';
}

function recoveryHome(){studyLeave();stopSound();release();clearInterval(examTick);document.querySelector('aside').innerHTML=menu(2);scrollTo(0,0);A.innerHTML='<header><strong>FALA · Recuperación</strong></header><button onclick="go(2)">Volver a progreso</button><h1>Respaldo integral del perfil</h1>';const box=document.createElement('article');A.append(box);window.FALA_RECOVERY.mount(box)}
