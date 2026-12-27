import { Metadata } from 'next';
import DocPage from '../../DocPage';
import styles from '../../doc.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy | ghostfleet',
  alternates: { canonical: 'https://ghostfleet.pablogarces.dev/privacy' },
  description: 'What the ghostfleet phone app keeps, where it goes and how to delete it. In English and Spanish.',
};

export const dynamic = 'force-static';

export default function GhostfleetPrivacy() {
  return (
    <DocPage appName="ghostfleet" title="Privacy Policy" accentColor="#0f766e">
      <section id="en">
        <p><a className={styles.link} href="#es">En español</a></p>
        <p>Last updated: 26 December 2026</p>
        <p>ghostfleet is a phone app for using your own computer from your phone. PG Labs publishes it. If you have a question about this page, write to <a className={styles.link} href="mailto:pasebarona@gmail.com">pasebarona@gmail.com</a>.</p>
        <p>This page is about the phone app. The ghostfleet program on your computer is separate. It runs under your control, and what it sends, for example to the AI service you use with it, depends on how you set it up.</p>
        <h2 className={styles.h2}>In short</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>The app connects to the computer you pair it with. There is no server of ours in between, so nothing you write, say or send reaches us, except a report that you decide to send.</li>
          <li className={styles.li}>The app has no ads, no analytics and no account.</li>
          <li className={styles.li}>What the app keeps is on your phone, and you can delete it.</li>
          <li className={styles.li}>With sample data, the app connects to nothing, and what you did there is gone when you leave it.</li>
        </ul>
        <h2 className={styles.h2}>What stays on your phone</h2>
        <p><strong>A key.</strong> When you connect your computer, the phone makes a key in its secure hardware. The key cannot leave the phone, and the app cannot read it. The phone asks for your fingerprint or your face before the key is used. The phone does that check by itself: the app only learns whether it passed.</p>
        <p><strong>Your computer&apos;s address.</strong> It is kept in the phone&apos;s protected storage, with the numbers that identify this connection.</p>
        <p><strong>Your drafts and settings.</strong> So that nothing you type is lost, the app keeps your drafts, the question a draft answers, the messages that are still on their way, and your requests to the app&apos;s assistant with the replies to them. It also keeps your settings, such as the language and the size of the text. All of this is in the app&apos;s private folder. The app does not save the chats themselves.</p>
        <p><strong>Copies of what you attach.</strong> When you attach a photo or a file, the app works from a copy in its temporary folder. The app deletes these copies the next time it starts, and when you disconnect the phone.</p>
        <p><strong>The sound of a reply that is read aloud.</strong> It is a temporary file, and the app deletes it when it has been played or when you stop it.</p>
        <p><strong>Backups.</strong> On Android, the app keeps all of this out of the phone&apos;s backup. On an iPhone, the phone&apos;s own backup can include the drafts, messages and settings above, but never the key.</p>
        <h2 className={styles.h2}>What goes to your computer</h2>
        <p>What you do in the app goes to your computer: your messages, your answers and approvals, the photos and files you attach (up to 6 MB each), your voice when you record it, and any password or code you type for your computer to use. It travels encrypted: the app only accepts addresses that start with https.</p>
        <p>If you use Tailscale so that your phone can reach your computer, that is another company&apos;s app, with a policy of its own.</p>
        <p>Your computer keeps these things for as long as you let it.</p>
        <h2 className={styles.h2}>What Google and Apple get</h2>
        <p><strong>On Android, the app sends nothing to Google.</strong> Replies are read aloud by your computer, or by a voice that is installed on the phone.</p>
        <p><strong>On an iPhone, two things can go through Apple, and only if you turn them on:</strong></p>
        <ul className={styles.ul}>
          <li className={styles.li}><strong>The phone&apos;s dictation.</strong> Your computer writes down what you say. If it cannot, the app offers the phone&apos;s dictation, and says first that your voice may go to Apple&apos;s servers.</li>
          <li className={styles.li}><strong>Notifications.</strong> Your computer sends them through Apple. They say, for example, &quot;A session needs you&quot;, without the name of a project, unless you turn names on at your computer. For this, Apple gives the app an identifier for your phone, and the app gives it to your computer.</li>
        </ul>
        <p><strong>The store.</strong> Google Play and the App Store tell us how many people install the app. They also show us reports of crashes from phones whose owners share them. They do not tell us who you are.</p>
        <p><strong>Links.</strong> A link you tap in the app opens in your browser, and that site sees your visit like any other.</p>
        <h2 className={styles.h2}>If you report an answer to us</h2>
        <p>The answers in a chat are written by the AI that you use on your computer. If one is harmful or offensive, the button above it lets you report it. The app shows you the text of that answer, you cut what you do not want to share, and the app opens your mail or another app that you choose. Nothing is sent until you send it there.</p>
        <p>Then we have what you sent and the address you sent it from. We use them only to look into the report, and we delete them if you ask.</p>
        <h2 className={styles.h2}>What the app asks your phone for</h2>
        <ul className={styles.ul}>
          <li className={styles.li}><strong>The camera,</strong> for a photo you take to send to your computer. Where the app has a button for it, it also reads the code that connects your computer, and nothing of that picture is kept or sent.</li>
          <li className={styles.li}><strong>The microphone,</strong> only while you record a voice note or talk to the app in voice mode. It closes when you leave the app. A note you had begun then waits in the open app, and goes only if you send it. A recording is not saved on the phone.</li>
          <li className={styles.li}><strong>Your fingerprint or your face,</strong> to open the app, and again before some actions, such as stopping a session or changing what a helper may do.</li>
          <li className={styles.li}><strong>On an iPhone, also</strong> notifications and dictation, each one when you turn it on.</li>
        </ul>
        <p>The app does not ask to see your photos or your files: the phone shows them to you, and the app gets only the ones you pick.</p>
        <p>You can say no to any of these requests. Only the fingerprint or the face is needed to use the app with your computer.</p>
        <h2 className={styles.h2}>How to delete it</h2>
        <p><strong>In the app:</strong> Settings, then <em>Disconnect this phone</em>. This deletes the key, your computer&apos;s address, the drafts, the messages, the requests, the copies of what you attached and the settings. Only the language you chose stays.</p>
        <p><strong>By deleting the app:</strong> on Android everything goes with it. An iPhone can keep the key and the address after the app is deleted, so disconnect first.</p>
        <p>What already reached your computer stays there, with its record of this phone, and you delete it there. We have nothing of yours to delete, unless you wrote to us or sent us a report.</p>
        <h2 className={styles.h2}>Children</h2>
        <p>ghostfleet is a work tool for adults. It is not made for children.</p>
        <h2 className={styles.h2}>Changes</h2>
        <p>If this policy changes, the new text will be on this page with its date.</p>
      </section>
      <section id="es" lang="es" style={{ marginTop: 56, paddingTop: 24, borderTop: '2px solid #eee' }}>
        <h2 className={styles.h1} style={{ color: '#0f766e' }}>Política de privacidad</h2>
        <p><a className={styles.link} href="#en">In English</a></p>
        <p>Última actualización: 26 de diciembre de 2026</p>
        <p>ghostfleet es una app para usar tu propia computadora desde el teléfono. La publica PG Labs. Si tienes una pregunta sobre esta página, escribe a <a className={styles.link} href="mailto:pasebarona@gmail.com">pasebarona@gmail.com</a>.</p>
        <p>Esta página trata de la app del teléfono. El programa ghostfleet de tu computadora es otra cosa. Funciona bajo tu control, y lo que envía, por ejemplo al servicio de IA que usas con él, depende de cómo lo configures.</p>
        <h2 className={styles.h2}>En resumen</h2>
        <ul className={styles.ul}>
          <li className={styles.li}>La app se conecta a la computadora que tú emparejas. No hay ningún servidor nuestro en medio, así que nada de lo que escribes, dices o envías nos llega, salvo un reporte que tú decidas enviar.</li>
          <li className={styles.li}>La app no tiene anuncios, ni analítica, ni cuentas.</li>
          <li className={styles.li}>Lo que la app guarda está en tu teléfono, y puedes borrarlo.</li>
          <li className={styles.li}>Con los datos de ejemplo, la app no se conecta a nada, y lo que hiciste ahí desaparece cuando sales.</li>
        </ul>
        <h2 className={styles.h2}>Lo que se queda en tu teléfono</h2>
        <p><strong>Una llave.</strong> Cuando conectas tu computadora, el teléfono crea una llave en su hardware seguro. La llave no puede salir del teléfono, y la app no puede leerla. El teléfono te pide la huella o la cara antes de usar la llave. Esa comprobación la hace el propio teléfono: la app solo sabe si salió bien.</p>
        <p><strong>La dirección de tu computadora.</strong> Se guarda en el almacenamiento protegido del teléfono, junto con los números que identifican esta conexión.</p>
        <p><strong>Tus borradores y ajustes.</strong> Para que no se pierda nada de lo que escribes, la app guarda tus borradores, la pregunta que responde un borrador, los mensajes que aún no han llegado, y tus pedidos al asistente de la app con sus respuestas. También guarda tus ajustes, como el idioma y el tamaño del texto. Todo esto está en la carpeta privada de la app. La app no guarda los chats.</p>
        <p><strong>Copias de lo que adjuntas.</strong> Cuando adjuntas una foto o un archivo, la app trabaja con una copia en su carpeta temporal. La app borra estas copias la próxima vez que se abre, y cuando desconectas el teléfono.</p>
        <p><strong>El sonido de una respuesta leída en voz alta.</strong> Es un archivo temporal, y la app lo borra cuando termina de sonar o cuando lo detienes.</p>
        <p><strong>Copias de seguridad.</strong> En Android, la app deja todo esto fuera de la copia de seguridad del teléfono. En un iPhone, la copia de seguridad del propio teléfono puede incluir los borradores, mensajes y ajustes de arriba, pero nunca la llave.</p>
        <h2 className={styles.h2}>Lo que va a tu computadora</h2>
        <p>Lo que haces en la app va a tu computadora: tus mensajes, tus respuestas y aprobaciones, las fotos y archivos que adjuntas (hasta 6 MB cada uno), tu voz cuando la grabas, y cualquier contraseña o código que escribas para que lo use tu computadora. Viaja cifrado: la app solo acepta direcciones que empiezan con https.</p>
        <p>Si usas Tailscale para que tu teléfono llegue a tu computadora, esa es una app de otra empresa, con su propia política.</p>
        <p>Tu computadora guarda estas cosas todo el tiempo que tú se lo permitas.</p>
        <h2 className={styles.h2}>Lo que reciben Google y Apple</h2>
        <p><strong>En Android, la app no envía nada a Google.</strong> Las respuestas las lee en voz alta tu computadora, o una voz instalada en el teléfono.</p>
        <p><strong>En un iPhone, dos cosas pueden pasar por Apple, y solo si tú las activas:</strong></p>
        <ul className={styles.ul}>
          <li className={styles.li}><strong>El dictado del teléfono.</strong> Tu computadora escribe lo que dices. Si no puede, la app te ofrece el dictado del teléfono, y antes te avisa de que tu voz puede ir a los servidores de Apple.</li>
          <li className={styles.li}><strong>Las notificaciones.</strong> Tu computadora las envía a través de Apple. Dicen, por ejemplo, &quot;Una sesión te necesita&quot;, sin el nombre de un proyecto, salvo que actives los nombres en tu computadora. Para esto, Apple le da a la app un identificador de tu teléfono, y la app se lo da a tu computadora.</li>
        </ul>
        <p><strong>La tienda.</strong> Google Play y App Store nos dicen cuántas personas instalan la app. También nos muestran informes de fallos de los teléfonos cuyos dueños los comparten. No nos dicen quién eres.</p>
        <p><strong>Los enlaces.</strong> Un enlace que tocas en la app se abre en tu navegador, y ese sitio ve tu visita como cualquier otra.</p>
        <h2 className={styles.h2}>Si nos reportas una respuesta</h2>
        <p>Las respuestas de un chat las escribe la IA que usas en tu computadora. Si una es dañina u ofensiva, el botón que tiene encima te deja reportarla. La app te muestra el texto de esa respuesta, quitas lo que no quieras compartir, y la app abre tu correo u otra app que elijas. Nada se envía hasta que lo envíes ahí.</p>
        <p>Entonces tenemos lo que enviaste y la dirección desde la que lo enviaste. Los usamos solo para revisar el reporte, y los borramos si nos lo pides.</p>
        <h2 className={styles.h2}>Lo que la app le pide a tu teléfono</h2>
        <ul className={styles.ul}>
          <li className={styles.li}><strong>La cámara,</strong> para una foto que tomas y envías a tu computadora. Donde la app tiene un botón para eso, también lee el código que conecta tu computadora, y nada de esa imagen se guarda ni se envía.</li>
          <li className={styles.li}><strong>El micrófono,</strong> solo mientras grabas una nota de voz o hablas con la app en modo de voz. Se cierra cuando sales de la app. Una nota que habías empezado espera en la app abierta, y se envía solo si tú la envías. La grabación no se guarda en el teléfono.</li>
          <li className={styles.li}><strong>Tu huella o tu cara,</strong> para abrir la app, y otra vez antes de algunas acciones, como detener una sesión o cambiar lo que puede hacer un ayudante.</li>
          <li className={styles.li}><strong>En un iPhone, además,</strong> las notificaciones y el dictado, cada uno cuando lo activas.</li>
        </ul>
        <p>La app no pide ver tus fotos ni tus archivos: el teléfono te los muestra a ti, y la app recibe solo los que eliges.</p>
        <p>Puedes decir que no a cualquiera de estos permisos. Solo la huella o la cara es necesaria para usar la app con tu computadora.</p>
        <h2 className={styles.h2}>Cómo borrarlo</h2>
        <p><strong>En la app:</strong> Ajustes, y luego <em>Desconectar este teléfono</em>. Esto borra la llave, la dirección de tu computadora, los borradores, los mensajes, los pedidos, las copias de lo que adjuntaste y los ajustes. Solo queda el idioma que elegiste.</p>
        <p><strong>Borrando la app:</strong> en Android todo se va con ella. Un iPhone puede conservar la llave y la dirección después de borrar la app, así que desconecta primero.</p>
        <p>Lo que ya llegó a tu computadora se queda ahí, con su registro de este teléfono, y lo borras ahí. Nosotros no tenemos nada tuyo que borrar, salvo que nos hayas escrito o enviado un reporte.</p>
        <h2 className={styles.h2}>Menores</h2>
        <p>ghostfleet es una herramienta de trabajo para adultos. No está hecha para niños.</p>
        <h2 className={styles.h2}>Cambios</h2>
        <p>Si esta política cambia, el texto nuevo estará en esta página con su fecha.</p>
      </section>
    </DocPage>
  );
}
