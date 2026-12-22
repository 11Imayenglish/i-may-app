// Legal texts of the site (Spain / EU). They are templates: the owner's data is
// filled in from the admin panel (Legal tab) and substituted into the {{variables}}.
//
// Tiny markup used by the texts (and by the optional custom text written in the panel):
//   ## Heading      - bullet      > quoted line      **bold**      blank line = new paragraph
//   {{name}}        replaced by the owner's data ("[pendiente de completar]" if empty)
//   {{?name}}       the whole line is dropped when that data is empty

export const LEGAL_DATE = "22 de diciembre de 2026";

export const LEGAL_PAGES = [
  { key: "aviso-legal", title: "Aviso legal", short: "Aviso legal" },
  { key: "privacidad", title: "Política de privacidad", short: "Privacidad" },
  { key: "cookies", title: "Política de cookies", short: "Cookies" },
  { key: "condiciones", title: "Condiciones generales de contratación", short: "Condiciones de contratación" },
  { key: "cancelaciones", title: "Política de cancelaciones y devoluciones", short: "Cancelaciones y devoluciones" },
  { key: "desistimiento", title: "Información sobre el derecho de desistimiento", short: "Derecho de desistimiento" },
  { key: "rgpd", title: "Cumplimiento del RGPD", short: "Cumplimiento del RGPD" },
];

// What the owner has to fill in (label, hint, whether the texts cannot be correct without it).
export const LEGAL_FIELDS = [
  { key: "titular", label: "Titular (nombre y apellidos, o razón social)", required: true, placeholder: "Ej. Ignacio Canalejo García" },
  { key: "nif", label: "NIF / CIF", required: true, placeholder: "Ej. 12345678Z" },
  { key: "domicilio", label: "Domicilio completo", required: true, placeholder: "Calle, número, código postal, ciudad, provincia" },
  { key: "email", label: "Email de contacto", required: true, placeholder: "atencionalcliente@imayenglish.com" },
  { key: "telefono", label: "Teléfono (opcional)", required: false, placeholder: "677 46 65 36" },
  { key: "registro", label: "Datos de inscripción en el Registro Mercantil (solo si eres sociedad)", required: false, placeholder: "Registro Mercantil de …, Tomo …, Folio …, Hoja …" },
  { key: "ciudad", label: "Ciudad de los juzgados que te corresponden", required: true, placeholder: "Ej. Madrid" },
  { key: "pagos", label: "Formas de pago que aceptas", required: true, placeholder: "Ej. transferencia bancaria, Bizum o tarjeta" },
  { key: "preaviso", label: "Horas de preaviso para cancelar una clase individual", required: true, placeholder: "24" },
  { key: "emailDerechos", label: "Email para ejercer derechos de protección de datos (si es distinto del de contacto)", required: false, placeholder: "" },
];

export const LEGAL_DEFAULT_OWNER = {
  titular: "",
  nif: "",
  domicilio: "",
  email: "atencionalcliente@imayenglish.com",
  telefono: "",
  registro: "",
  ciudad: "",
  pagos: "",
  preaviso: "24",
  emailDerechos: "",
};

const TEMPLATES = {
  "aviso-legal": `
## 1. Datos identificativos del titular
En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de que el titular de este sitio web es:
- **Titular:** {{titular}}
- **NIF/CIF:** {{nif}}
- **Domicilio:** {{domicilio}}
- **Email:** {{email}}
- {{?telefono}}**Teléfono:** {{telefono}}
- {{?registro}}**Registro:** {{registro}}
- **Sitio web:** {{web}} (nombre comercial: {{marca}})

## 2. Objeto
Este sitio web ofrece información sobre los servicios de formación de inglés del titular (clases individuales y packs) y una plataforma privada para alumnos con ejercicios, teoría, material descargable y seguimiento del progreso. El acceso a los contenidos de la plataforma requiere crear una cuenta y que el titular la apruebe.

## 3. Condiciones de uso
El acceso y uso de este sitio web atribuye la condición de usuario e implica la aceptación de este Aviso legal. El usuario se compromete a hacer un uso adecuado de la web y de sus contenidos, conforme a la ley, la buena fe y el orden público, y a no emplearlos con fines ilícitos o lesivos para el titular o terceros.
Las cuentas de alumno son personales e intransferibles. El usuario es responsable de custodiar su contraseña y no debe compartir su acceso con otras personas.

## 4. Propiedad intelectual e industrial
Los textos, ejercicios, audios, imágenes, teoría, documentos descargables, diseño, logotipos y demás contenidos de este sitio web son titularidad de {{titular}} o se utilizan con la debida autorización, y están protegidos por la normativa de propiedad intelectual e industrial.
Queda prohibida su reproducción, distribución, comunicación pública, transformación o puesta a disposición de terceros, total o parcial, sin autorización expresa y por escrito del titular. El acceso a la plataforma da derecho a un uso personal y con fines de estudio, no a su copia ni reventa.
Cambridge, Cambridge English, PET, FCE, CAE y las demás denominaciones de exámenes o instituciones que puedan aparecer son marcas de sus respectivos titulares y se mencionan solo para identificar el tipo de examen al que se prepara el alumno. Este sitio web es independiente: no está patrocinado, avalado ni afiliado a Cambridge University Press & Assessment ni a ninguna institución militar u organismo examinador.

## 5. Exclusión de garantías y responsabilidad
El titular trabaja para que la información y los materiales sean correctos y estén actualizados, pero no garantiza que estén libres de errores ni que el servicio esté disponible de forma ininterrumpida. Puede haber interrupciones por mantenimiento o por causas ajenas a su control.
Los materiales son una herramienta de preparación: el titular **no garantiza resultados** en exámenes oficiales, que dependen del esfuerzo del alumno y de organismos independientes.
El titular no se responsabiliza del contenido ni del funcionamiento de sitios web de terceros a los que se pueda enlazar.

## 6. Enlaces
Este sitio puede contener enlaces a páginas de terceros. El titular no controla esos sitios ni responde de sus contenidos o políticas. Quien desee enlazar a este sitio web debe pedir autorización previa.

## 7. Protección de datos y cookies
El tratamiento de datos personales se rige por la [[privacidad]] y el uso de cookies por la [[cookies]].

## 8. Legislación aplicable y jurisdicción
Este Aviso legal se rige por la legislación española. Para cualquier controversia, y salvo que la ley establezca otro fuero imperativo, las partes se someten a los juzgados y tribunales de {{ciudad}}. Si el usuario tiene la condición de consumidor, serán competentes los juzgados de su domicilio, conforme a la normativa de consumidores.

## 9. Modificaciones
El titular puede modificar este Aviso legal cuando lo considere necesario. Última actualización: {{fecha}}.
`,

  privacidad: `
Tu privacidad nos importa. Esta política explica qué datos personales tratamos, para qué, con qué base legal y qué derechos tienes, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).

## 1. Responsable del tratamiento
- **Responsable:** {{titular}}
- **NIF/CIF:** {{nif}}
- **Domicilio:** {{domicilio}}
- **Email para cualquier asunto de privacidad:** {{emailDerechos}}

## 2. Qué datos tratamos
- **Datos de tu cuenta:** nombre, email y contraseña (la contraseña se guarda cifrada; ni nosotros podemos verla).
- **Datos de uso académico:** nivel asignado, ejercicios realizados y resultados, redacciones o teoría marcadas como completadas, documentos descargados y fechas de actividad.
- **Datos de tu contratación:** pack o plan contratado, fecha de inicio y de vencimiento.
- **Ficha del profesor (privada):** notas que el profesor anota para personalizar la enseñanza, como ciudad de procedencia, ocupación, edad, estado civil, si tiene hijos, objetivo y comentarios; y, en el área militar, rango y destino. No es visible para otros alumnos. **Te pedimos que no nos facilites información clasificada ni datos sensibles que no sean necesarios.**
- **Foto de perfil:** solo si decides subirla (es opcional).
- **Datos que nos envíes** por correo u otros medios cuando nos contactes.
- **Datos técnicos mínimos** necesarios para que la web funcione y sea segura (por ejemplo, dirección IP en los registros del servidor).

## 3. Para qué los usamos y con qué base legal
- **Crear y gestionar tu cuenta de alumno, darte acceso a la plataforma y prestarte el servicio contratado** — base: ejecución del contrato o de medidas precontractuales (art. 6.1.b RGPD).
- **Seguimiento de tu progreso y personalización de la enseñanza** (resultados, actividad, ficha del profesor) — base: ejecución del contrato (art. 6.1.b) y el interés legítimo en ofrecer un servicio educativo de calidad (art. 6.1.f).
- **Enviarte correos relacionados con tu cuenta** (confirmación, recuperación de contraseña, avisos del servicio) — base: ejecución del contrato (art. 6.1.b).
- **Responder a tus consultas** — base: tu solicitud (art. 6.1.b) o el interés legítimo (art. 6.1.f).
- **Cumplir obligaciones legales**, como las contables y fiscales — base: obligación legal (art. 6.1.c).
- **Mostrar tu foto de perfil** — base: tu consentimiento (art. 6.1.a), que puedes retirar en cualquier momento quitando la foto.
- **Seguridad de la plataforma y prevención de usos indebidos** (por ejemplo, cuentas compartidas o copia de materiales) — base: interés legítimo (art. 6.1.f).
No tomamos decisiones automatizadas con efectos jurídicos sobre ti. La corrección automática de ejercicios es una ayuda al estudio y no produce efectos jurídicos.

## 4. Cuánto tiempo conservamos tus datos
Mientras mantengas tu cuenta y, después, durante los plazos legales de conservación y de prescripción de posibles responsabilidades (por ejemplo, los datos fiscales y contables se guardan los años que exige la ley). Cuando ya no sean necesarios, se suprimen o se anonimizan. Puedes pedir la baja de tu cuenta en cualquier momento.

## 5. A quién comunicamos tus datos
No vendemos tus datos. Solo los compartimos con proveedores que nos prestan servicios y actúan como encargados del tratamiento, con contrato conforme al art. 28 RGPD:
- **Supabase** — base de datos, autenticación y almacenamiento de archivos de la plataforma.
- **Vercel** — alojamiento de la página web.
- **Resend** — envío de correos electrónicos de la cuenta (confirmación y recuperación de contraseña).
- **Google (Google Workspace)** — correo electrónico de la academia, por el que se reciben las consultas y las redacciones para corregir.
También podremos comunicar datos a las administraciones y autoridades cuando una ley lo exija.

## 6. Transferencias internacionales
Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, en particular en Estados Unidos. En ese caso, las transferencias se amparan en garantías adecuadas, como las cláusulas contractuales tipo de la Comisión Europea o el Marco de Privacidad de Datos UE-EE. UU. Puedes pedirnos más información sobre estas garantías escribiendo a {{emailDerechos}}.

## 7. Tus derechos
Puedes ejercer en cualquier momento los derechos de **acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad**, y retirar tu consentimiento cuando el tratamiento se base en él. Para ello escribe a {{emailDerechos}} indicando el derecho que quieres ejercer y adjuntando un documento que acredite tu identidad. Contestaremos en el plazo máximo de un mes.
Esto incluye tu derecho a saber qué notas figuran en tu ficha de alumno y a pedir su corrección o supresión.
Si crees que tus derechos no han sido atendidos, puedes presentar una reclamación ante la **Agencia Española de Protección de Datos** (www.aepd.es).

## 8. Menores de edad
Los servicios están dirigidos a mayores de 14 años. Si un menor de 14 años quiere usar la plataforma, necesitamos el consentimiento de sus padres o tutores legales. Si detectamos que hemos recogido datos de un menor sin ese consentimiento, los eliminaremos.

## 9. Seguridad
Aplicamos medidas técnicas y organizativas adecuadas: conexión cifrada (HTTPS), contraseñas almacenadas de forma cifrada, control de acceso por roles (cada alumno solo accede a su información y las notas del profesor solo las ve el administrador) y copias de seguridad gestionadas por el proveedor de la base de datos.

## 10. Cambios en esta política
Podemos actualizar esta política para adaptarla a cambios legales o del servicio. Publicaremos la versión vigente en esta página. Última actualización: {{fecha}}.
`,

  cookies: `
## 1. ¿Qué son las cookies?
Las cookies y tecnologías similares (como el almacenamiento local del navegador) son pequeños archivos o datos que un sitio web guarda en tu dispositivo. Esta política cumple el artículo 22.2 de la LSSI-CE y la guía de la Agencia Española de Protección de Datos.

## 2. Qué usamos en esta web
Esta web **solo utiliza almacenamiento técnico necesario** para funcionar. Está exento de consentimiento porque es imprescindible para prestar el servicio que solicitas. No usamos cookies analíticas, publicitarias ni de seguimiento, y no cargamos fuentes ni recursos de terceros que rastreen al visitante (las tipografías se sirven desde este mismo sitio).
- **Sesión de usuario** (almacenamiento local de {{web}}): guarda que has iniciado sesión para que no tengas que identificarte en cada página. Necesaria. Dura hasta que cierres sesión o caduque.
- **imay:preferredTrack**: recuerda si prefieres ver el área Civil o Militar. Personalización que eliges tú. Se mantiene hasta que la borres.
- **imay:cookieConsent**: guarda tu decisión sobre esta política de cookies para no preguntarte en cada visita. Necesaria. Se conserva hasta 12 meses.
- **Preferencias del editor** (richTextColor, richMarkColor): solo las usa el administrador al editar contenidos.

## 3. Cookies no necesarias
Actualmente **no utilizamos** cookies no necesarias. Si en el futuro añadiéramos alguna (por ejemplo, de estadísticas), solo se activaría si la aceptas, y actualizaríamos esta política. Puedes cambiar o retirar tu elección en cualquier momento desde el enlace **«Configurar cookies»** del pie de página.

## 4. Cómo gestionar o borrar las cookies desde el navegador
Puedes bloquear o eliminar el almacenamiento del sitio desde la configuración de tu navegador (Chrome, Firefox, Safari, Edge…). Si lo bloqueas, es posible que no puedas mantener la sesión iniciada.

## 5. Más información
Para dudas sobre esta política escribe a {{email}}. Consulta también la [[privacidad]]. Última actualización: {{fecha}}.
`,

  condiciones: `
## 1. Identificación del prestador
Estas condiciones regulan la contratación de los servicios de {{marca}}, cuyo titular es {{titular}}, con NIF/CIF {{nif}} y domicilio en {{domicilio}}. Contacto: {{email}}.

## 2. Objeto
Los servicios consisten en formación de inglés online, que puede incluir **clases individuales**, **packs de 3 o 6 meses** y el acceso a la **plataforma de alumnos** (ejercicios, teoría, material descargable, correcciones y seguimiento del progreso), orientados a la preparación de exámenes civiles y/o militares.

## 3. Proceso de contratación
La contratación se realiza poniéndote en contacto con {{marca}} por los medios indicados en la web, aceptando la propuesta de servicio y precio y, en su caso, realizando el pago. Para usar la plataforma debes además crear una cuenta, que el titular aprobará. Antes de contratar recibirás la información sobre el servicio, su precio y duración. Al contratar declaras haber leído y aceptado estas condiciones, el [[aviso-legal]] y la [[privacidad]].

## 4. Precios y pago
El precio de cada servicio se comunica antes de contratar e incluye los impuestos que correspondan. Formas de pago aceptadas: {{pagos}}. El pago de un pack se realiza según se acuerde al contratar. El titular podrá modificar sus tarifas, sin que afecte a los servicios ya contratados y pagados.

## 5. Duración y vigencia de los packs
Los packs tienen la duración contratada (3 o 6 meses) contada desde la **fecha de inicio** que figura en la ficha del alumno. Al terminar ese plazo, el pack vence y deja de dar derecho a las prestaciones incluidas, salvo renovación. La fecha de vencimiento se muestra al alumno en su ficha.

## 6. Cuenta de alumno y uso de la plataforma
- La cuenta es personal e intransferible; no se puede compartir ni ceder el acceso.
- El titular puede suspender o cancelar una cuenta que se use de forma indebida (por ejemplo, compartiéndola o copiando y distribuyendo los materiales) o que incumpla estas condiciones.
- Los materiales están protegidos por derechos de propiedad intelectual (ver [[aviso-legal]]) y solo pueden usarse para el estudio personal del alumno.

## 7. Correcciones y plazos
Las correcciones de redacciones se entregan, de forma orientativa, entre 1 y 7 días naturales desde la entrega del documento, siempre que el alumno siga las instrucciones de entrega indicadas en la web.

## 8. Obligaciones del alumno
Facilitar datos veraces, custodiar su contraseña, respetar los horarios acordados de las clases, hacer un uso lícito de la plataforma y respetar los derechos de propiedad intelectual.

## 9. Responsabilidad
El titular se compromete a prestar el servicio con la diligencia profesional debida. **No garantiza que el alumno apruebe un examen oficial**, ya que depende de su dedicación y de organismos independientes. El titular no responde de interrupciones del servicio por causas ajenas a su control ni del mal uso de la plataforma por el alumno. Nada de lo aquí previsto limita los derechos que la ley reconoce a los consumidores.

## 10. Cancelaciones, devoluciones y desistimiento
Se rigen por la [[cancelaciones]] y por la información sobre el [[desistimiento]].

## 11. Protección de datos
El tratamiento de tus datos se explica en la [[privacidad]].

## 12. Modificación de las condiciones
El titular puede modificar estas condiciones. Las modificaciones no afectarán a los servicios ya contratados salvo que lo exija la ley, y se publicarán en esta página. Última actualización: {{fecha}}.

## 13. Atención al cliente y reclamaciones
Puedes enviarnos tus quejas o reclamaciones a {{email}}. Si no quedas conforme, puedes acudir a los servicios de consumo de tu comunidad autónoma.

## 14. Ley aplicable y jurisdicción
Estas condiciones se rigen por la ley española. Si eres consumidor, serán competentes los juzgados de tu domicilio; en los demás casos, los de {{ciudad}}.
`,

  cancelaciones: `
## 1. Clases individuales
- Puedes **cancelar o cambiar una clase sin coste** avisando con al menos **{{preaviso}} horas** de antelación por email o por el canal que hayamos acordado.
- Si cancelas con menos antelación o no te presentas, la clase se considerará impartida y se descontará de tu pack o se cobrará, salvo causa de fuerza mayor justificada.
- Si es el profesor quien cancela o no puede impartir la clase, **la recuperaremos** en una fecha que te venga bien o, si prefieres, te devolveremos su importe.

## 2. Packs de 3 y 6 meses
- El pack se paga por adelantado según lo acordado y tiene una duración fija desde su fecha de inicio.
- Una vez comenzado el servicio, no se devuelve la parte proporcional correspondiente a los días o clases ya disfrutados.
- Si dejas de usar el pack por decisión propia antes de que venza, no hay devolución del tiempo restante, salvo lo que la ley te reconozca (ver [[desistimiento]]).
- Si el titular no puede prestarte el servicio contratado por causas que le sean imputables, te ofreceremos recuperarlo o la **devolución proporcional** de lo no prestado.

## 3. Derecho de desistimiento
Si eres consumidor, tienes derecho a desistir del contrato en 14 días naturales, en las condiciones que se explican en la página de [[desistimiento]].

## 4. Cómo solicitar una devolución
Escribe a {{email}} indicando tu nombre, el servicio contratado y el motivo. Si la devolución procede, la haremos por el **mismo medio de pago** que utilizaste, sin coste para ti, **como máximo en 14 días** desde que aceptemos tu solicitud (o, en caso de desistimiento, desde que nos comuniques tu decisión).

## 5. Errores de cobro
Si detectas un cobro incorrecto, avísanos cuanto antes y lo regularizaremos.

## 6. Cuentas y acceso
Si tu pack vence o se resuelve el contrato, tu acceso a la plataforma podrá desactivarse. Puedes pedir en cualquier momento la baja de tu cuenta y la supresión de tus datos (ver [[privacidad]]).

Última actualización: {{fecha}}.
`,

  desistimiento: `
Esta información está dirigida a los **consumidores y usuarios** (personas que contratan fuera de su actividad profesional), conforme al Real Decreto Legislativo 1/2007 (Ley General para la Defensa de los Consumidores y Usuarios).

## 1. Derecho de desistimiento
Tienes derecho a desistir del contrato de servicios en un plazo de **14 días naturales sin necesidad de justificación**. El plazo de desistimiento expira a los 14 días naturales del día de la celebración del contrato.

## 2. Cómo ejercerlo
Para ejercer el derecho de desistimiento debes notificarnos tu decisión de desistir mediante una declaración inequívoca (por ejemplo, un email) a:
- {{titular}} — {{domicilio}} — {{email}}
Puedes utilizar el modelo de formulario que aparece más abajo, aunque su uso no es obligatorio. Para cumplir el plazo basta con que la comunicación relativa al ejercicio de este derecho sea enviada antes de que venza dicho plazo.

## 3. Consecuencias del desistimiento
Si desistes, te devolveremos **todos los pagos recibidos**, sin demoras indebidas y, en todo caso, **a más tardar 14 días naturales** desde la fecha en que nos informes de tu decisión. Haremos la devolución utilizando el mismo medio de pago que empleaste en la transacción inicial, salvo que hayas dispuesto expresamente otra cosa; en cualquier caso, no incurrirás en ningún gasto como consecuencia de la devolución.

## 4. Si la prestación del servicio ya ha empezado
Si has solicitado expresamente que la prestación del servicio (por ejemplo, el acceso a la plataforma o el inicio de las clases) comience durante el plazo de desistimiento, y después desistes, deberás **abonar un importe proporcional** a lo que se te haya prestado hasta el momento en que nos comuniques el desistimiento, en relación con el total del contrato.

## 5. Cuándo se pierde el derecho de desistimiento
- Cuando el servicio haya sido **completamente ejecutado**, si la ejecución ha comenzado con tu consentimiento expreso previo y con el reconocimiento por tu parte de que pierdes el derecho de desistimiento una vez que hayamos ejecutado íntegramente el contrato.
- En el suministro de **contenido digital** que no se presta en un soporte material (por ejemplo, el acceso y descarga de materiales de la plataforma), cuando la ejecución haya comenzado con tu consentimiento previo y expreso y con el reconocimiento de que, en consecuencia, pierdes el derecho de desistimiento.
Antes de empezar a prestarte el servicio dentro de los 14 días te pediremos tu consentimiento expreso para ello.

## 6. Modelo de formulario de desistimiento
(Solo debes cumplimentar y enviar este formulario si deseas desistir del contrato.)
> A la atención de {{titular}}, {{domicilio}}, {{email}}:
> Por la presente le comunico que desisto de mi contrato de prestación del servicio siguiente: ______________________
> Contratado el: ______________  /  Recibido el: ______________
> Nombre del consumidor y usuario: ______________________
> Domicilio del consumidor y usuario: ______________________
> Firma del consumidor y usuario (solo si el presente formulario se presenta en papel): ______________________
> Fecha: ______________

Última actualización: {{fecha}}.
`,

  rgpd: `
Esta página resume cómo {{marca}} cumple el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD). El detalle de cada tratamiento está en la [[privacidad]].

## 1. Principios que aplicamos
- **Licitud, lealtad y transparencia:** te explicamos qué datos tratamos y por qué, y siempre tenemos una base legal.
- **Limitación de la finalidad:** usamos los datos solo para lo que te hemos informado (gestionar tu cuenta, prestar el servicio y hacer seguimiento académico).
- **Minimización:** pedimos solo los datos necesarios. Los campos opcionales (como la foto de perfil) son voluntarios.
- **Exactitud:** puedes pedir que corrijamos tus datos en cualquier momento.
- **Limitación del plazo de conservación:** no guardamos los datos más tiempo del necesario.
- **Integridad y confidencialidad:** aplicamos las medidas de seguridad descritas más abajo.
- **Responsabilidad proactiva:** documentamos nuestras decisiones y medidas.

## 2. Medidas de seguridad
- Conexión cifrada (HTTPS) en toda la web.
- Contraseñas almacenadas de forma cifrada (nunca en claro).
- Control de acceso por roles: cada alumno solo ve su propia información; las notas del profesor y los datos de todos los alumnos solo son accesibles para el administrador.
- Los contenidos de la plataforma solo son accesibles para alumnos con cuenta aprobada.
- Copias de seguridad y disponibilidad gestionadas por el proveedor de la base de datos.
- Acceso de administración protegido con credenciales propias.

## 3. Registro de actividades de tratamiento (resumen)
- **Gestión de alumnos y cuentas** — datos identificativos y de contacto; base: contrato; destinatarios: encargados de tratamiento; plazo: vigencia de la relación y plazos legales.
- **Seguimiento académico y ficha del profesor** — resultados, actividad, notas del profesor; base: contrato e interés legítimo; acceso: solo el profesor.
- **Facturación y obligaciones fiscales** — datos de contratación y pago; base: obligación legal; plazo: el exigido por la ley.
- **Comunicaciones** — correos de cuenta y respuestas a consultas; base: contrato / interés legítimo.

## 4. Encargados de tratamiento y transferencias
Trabajamos con proveedores (Supabase, Vercel, Resend y Google) con los que se han aceptado las condiciones de encargo de tratamiento del art. 28 RGPD. Cuando hay transferencias fuera del EEE se apoyan en garantías adecuadas (cláusulas contractuales tipo o marco de privacidad UE-EE. UU.).

## 5. Tus derechos
Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, y retirar tu consentimiento, escribiendo a {{emailDerechos}}. Respondemos en un plazo máximo de un mes. También puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).

## 6. Violaciones de seguridad
Si se produjera una brecha de seguridad que suponga un riesgo para tus derechos y libertades, la notificaremos a la Agencia Española de Protección de Datos en el plazo máximo de 72 horas y, cuando el riesgo sea alto, te informaremos a ti sin dilación indebida.

## 7. Delegado de protección de datos
Dada la naturaleza y el volumen de los tratamientos, no estamos obligados a designar un delegado de protección de datos. Para cualquier cuestión de privacidad, puedes escribir a {{emailDerechos}}.

## 8. Consentimiento y cookies
Solicitamos tu consentimiento expreso cuando es necesario (por ejemplo, para la foto de perfil o para cookies no necesarias), y puedes retirarlo en cualquier momento. Consulta la [[cookies]].

Última actualización: {{fecha}}.
`,
};

const MISSING = "[pendiente de completar]";

function valuesFor(owner, extra) {
  const o = { ...LEGAL_DEFAULT_OWNER, ...(owner || {}) };
  return {
    ...o,
    emailDerechos: (o.emailDerechos || "").trim() || o.email,
    web: extra.web,
    marca: extra.marca,
    fecha: extra.fecha || LEGAL_DATE,
  };
}

// The text of a page with the owner's data in place (a custom text overrides the template).
export function renderLegalSource(key, owner, extra = {}, override = "") {
  const source = (override || "").trim() || TEMPLATES[key] || "";
  const values = valuesFor(owner, { web: "englishimay.com", marca: "I may", ...extra });
  return source
    .split("\n")
    .filter((line) => {
      const m = line.match(/\{\{\?(\w+)\}\}/);
      return !m || String(values[m[1]] || "").trim() !== "";
    })
    .map((line) =>
      line
        .replace(/\{\{\?\w+\}\}/g, "")
        .replace(/\{\{(\w+)\}\}/g, (_, name) => {
          const v = String(values[name] ?? "").trim();
          return v || MISSING;
        })
    )
    .join("\n")
    .trim();
}

export function legalTemplate(key) {
  return TEMPLATES[key] || "";
}

// Names of the required fields that are still empty.
export function missingLegalFields(owner) {
  const o = { ...LEGAL_DEFAULT_OWNER, ...(owner || {}) };
  return LEGAL_FIELDS.filter((f) => f.required && !String(o[f.key] || "").trim());
}
