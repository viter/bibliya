import type { JSX } from 'react';
import { Block, Bullets, Faq, Note, Section, Steps, Ui } from './parts';

const sections = [
  { id: 'chytannia', title: 'Lectura' },
  { id: 'poshuk', title: 'Búsqueda' },
  { id: 'vyhliad', title: 'Apariencia' },
  { id: 'akaunt', title: 'Cuenta' },
  { id: 'tsytaty', title: 'Mis citas' },
  { id: 'pytannia', title: 'Preguntas frecuentes' },
];

export default function DopomohaEs(): JSX.Element {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-10 pb-16 leading-relaxed text-foreground">
      <header>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">Cómo usar este sitio</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">
          Lea la Biblia en la traducción de Félix Torres Amat, busque las palabras que necesite y
          guarde sus versículos favoritos en su propia colección de citas.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Sin cuenta
          </h2>
          <ul className="list-disc pl-5">
            <li>leer todos los libros</li>
            <li>buscar palabras y frases</li>
            <li>elegir el tema y los colores del sitio</li>
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Con cuenta
          </h2>
          <ul className="list-disc pl-5">
            <li>seleccionar versículos y copiarlos con su referencia</li>
            <li>guardar citas</li>
            <li>ordenarlas por categorías</li>
          </ul>
        </div>
      </div>

      <nav aria-label="Contenido de la ayuda" className="border-y border-border py-4">
        <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Contenido
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-primary underline underline-offset-4">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="chytannia" title="Lectura">
        <Block title="Abrir un libro">
          <p>
            En la página de inicio, los libros están divididos en <strong>Antiguo</strong> y{' '}
            <strong>Nuevo Testamento</strong>. Haga clic en el nombre de un libro para abrirlo. Para
            volver a la lista de libros, haga clic en el botón de inicio, en la esquina superior
            izquierda. En todas las páginas, excepto en las de los libros, también puede hacer clic
            en el título «Sagrada Biblia» de la parte superior.
          </p>
        </Block>

        <Block title="Moverse entre capítulos">
          <p>
            En un ordenador, la lista de capítulos está siempre visible a la izquierda del texto:
            haga clic en un capítulo y el texto se desplazará hasta él. El capítulo que está leyendo
            aparece en negrita.
          </p>
          <p>En un teléfono, la lista de capítulos está oculta. Puede abrirla de dos maneras:</p>
          <Bullets>
            <li>toque el icono de menú (tres líneas) en la esquina superior izquierda;</li>
            <li>
              o deslice el dedo hacia la <strong>derecha</strong> sobre el texto. Deslícelo hacia la{' '}
              <strong>izquierda</strong> para cerrarla.
            </li>
          </Bullets>
          <p>
            El gesto debe ser largo y horizontal, así que el desplazamiento normal hacia arriba y
            hacia abajo no abrirá el menú.
          </p>
        </Block>

        <Block title="Latín, griego y hebreo">
          <p>
            También puede leer todos los libros en <strong>latín</strong> (la Vulgata) y en{' '}
            <strong>griego</strong> (la Septuaginta y el Nuevo Testamento), y los libros de la
            Biblia hebrea en <strong>hebreo</strong>. Abra un libro, haga clic en el icono del libro
            abierto, arriba, y elija un texto: se abrirá el mismo capítulo.
          </p>
          <p>
            En estos textos, la numeración de capítulos y versículos difiere en algunos lugares. La
            búsqueda solo abarca la traducción en el idioma actual del sitio.
          </p>
        </Block>
      </Section>

      <Section id="poshuk" title="Búsqueda">
        <Steps>
          <li>Haga clic en el icono de la lupa, en la esquina superior derecha.</li>
          <li>
            Escriba una palabra o frase de al menos <strong>3 caracteres</strong>. No importa si la
            escribe con tildes o sin ellas.
          </li>
          <li>
            Limite la búsqueda si lo necesita. Seleccione <Ui>Antiguo Testamento</Ui> o{' '}
            <Ui>Nuevo Testamento</Ui>, o bien libros concretos (pase el cursor sobre una abreviatura
            para ver el nombre completo).
          </li>
          <li>
            Haga clic en <Ui solid>Buscar</Ui>.
          </li>
        </Steps>

        <Note>
          <strong>Un testamento o libros concretos.</strong> Al seleccionar un testamento se
          desmarcan los libros que haya elegido, y viceversa. Si no selecciona nada, se busca en
          toda la Biblia.
        </Note>

        <Block title="Qué verá">
          <p>
            Primero aparecen los versículos con las palabras exactamente en el orden en que las
            escribió. Después, los que contienen todas las palabras y, por último, los que contienen
            al menos una. Las palabras encontradas se resaltan en amarillo. Las palabras muy cortas,
            como «de», no se tienen en cuenta si también busca otras más largas.
          </p>
          <p>
            Haga clic en un versículo de los resultados y el libro se abrirá en ese versículo{' '}
            <strong>en una pestaña nueva</strong>. La lista de resultados permanecerá abierta. Si
            hay más de 50 versículos, use los números de página situados debajo de la lista para ver
            los demás.
          </p>
        </Block>
      </Section>

      <Section id="vyhliad" title="Apariencia">
        <p>
          Dos botones cercanos a la lupa permiten adaptar el sitio a su vista. Este navegador
          recordará su elección.
        </p>
        <Bullets>
          <li>
            <strong>Tema.</strong> El icono de la luna o del sol cambia entre el tema claro y el
            oscuro. El oscuro es más cómodo para leer por la noche.
          </li>
          <li>
            <strong>Esquema de colores.</strong> El icono de la paleta abre 10 esquemas: Pluma de
            medianoche, Bizancio, Pergamino del bosque, Cardenillo y otros. Puede combinar cualquier
            esquema con cualquiera de los dos temas.
          </li>
        </Bullets>
        <p>
          El botón que está junto a ellos muestra el idioma actual, por ejemplo <Ui>ES</Ui>. Haga
          clic en él y elija otro idioma para abrir la misma página en ese idioma. Al principio, el
          sitio se abre en el idioma de su navegador y después recuerda su elección.
        </p>
        <p>
          Al leer un libro en un teléfono, todos estos botones están dentro del menú de capítulos
          (véase más arriba).
        </p>
      </Section>

      <Section id="akaunt" title="Cuenta">
        <p>Solo necesita una cuenta para las citas. Puede leer y buscar sin ella.</p>

        <Block title="Crear una cuenta">
          <Steps>
            <li>
              Haga clic en el icono de la persona, en la esquina superior derecha, y después en{' '}
              <strong>Crear cuenta</strong>.
            </li>
            <li>
              Escriba su nombre (al menos 2 caracteres), su correo electrónico y una contraseña (al
              menos 8 caracteres). Escriba la contraseña dos veces.
            </li>
            <li>
              Abra el mensaje que le enviará el sitio y siga el enlace. Su sesión se iniciará de
              inmediato.
            </li>
          </Steps>
          <Note warn>
            No podrá iniciar sesión hasta que confirme su correo electrónico. Si lo intenta, el
            sitio le enviará un nuevo enlace. ¿No encuentra el mensaje? Revise la carpeta de correo
            no deseado.
          </Note>
        </Block>

        <Block title="Iniciar sesión">
          <p>
            Escriba su correo electrónico y su contraseña, o use el botón de <strong>Google</strong>
            , que no requiere contraseña. Una vez iniciada la sesión, el icono de la persona cambia
            por el de cerrar sesión. Pase el cursor sobre él para ver su nombre y haga clic para
            cerrar la sesión.
          </p>
        </Block>

        <Block title="Contraseña olvidada">
          <p>
            En la página de inicio de sesión, haga clic en{' '}
            <strong>¿Ha olvidado su contraseña?</strong>, escriba su correo electrónico y recibirá
            un mensaje con un enlace. Ábralo para crear una nueva contraseña.
          </p>
        </Block>
      </Section>

      <Section id="tsytaty" title="Mis citas">
        <Block title="Cómo guardar una cita">
          <Steps>
            <li>Inicie sesión y abra un libro.</li>
            <li>
              Seleccione un fragmento con el ratón o con el dedo, como en cualquier página. La
              selección debe empezar y terminar dentro de los versículos.
            </li>
            <li>
              Sobre la selección aparecerá una pequeña barra con dos botones: <Ui>Copiar</Ui> y{' '}
              <Ui>Crear una cita</Ui> (el icono de las comillas).
            </li>
            <li>
              En la ventana <strong>Nueva cita</strong>, modifique el texto si lo necesita, elija
              las categorías y haga clic en <Ui solid>Guardar</Ui>.
            </li>
          </Steps>
          <p>
            Los números de los versículos no se incluyen en el texto. En su lugar, el sitio añade la
            referencia al final:
          </p>
          <figure className="rounded-lg border border-border bg-card p-4">
            <figcaption className="mb-1.5 text-xs tracking-wider text-muted-foreground uppercase">
              Ejemplo de referencia: libro, capítulo, versículos
            </figcaption>
            <p className="italic">
              Texto de los versículos seleccionados…{' '}
              <span className="font-medium text-primary not-italic">(Jn 3,16)</span>
            </p>
          </figure>
          <p>
            El botón <strong>Copiar</strong> de la barra también copia el texto con esta referencia,
            lo que resulta práctico para enviar un versículo en un mensaje.
          </p>
          <Note>La barra de selección solo aparece cuando ha iniciado sesión.</Note>
        </Block>

        <Block title="Categorías">
          <p>
            Las categorías ayudan a ordenar las citas por temas, como «Oración», «Consuelo» o «Para
            una homilía». Puede crear una en la misma ventana <strong>Nueva cita</strong>: haga clic
            en <Ui>Añadir categoría</Ui>, escriba un nombre y guárdela. Una cita puede tener varias
            categorías.
          </p>
          <p>
            Si no elige ninguna categoría, la cita se guarda en <strong>Sin categoría</strong>. En
            cuanto le añada una categoría propia, «Sin categoría» desaparecerá de esa cita.
          </p>
        </Block>

        <Block title="Ver y filtrar">
          <p>
            Todas las citas guardadas están en la página <strong>Citas</strong>. El botón con el
            icono de las comillas aparece en la barra superior al iniciar sesión; en un teléfono no
            lleva texto. Las citas más recientes aparecen primero.
          </p>
          <Bullets>
            <li>
              La lista de categorías está a la derecha. En un teléfono, ábrala con el botón{' '}
              <Ui>Categorías</Ui>.
            </li>
            <li>
              Haga clic en una categoría para ver solo sus citas. Puede elegir varias para ver las
              citas de cualquiera de ellas.
            </li>
            <li>Vuelva a hacer clic en una categoría para desmarcarla.</li>
            <li>Cada cita tiene un botón para copiarla.</li>
          </Bullets>
        </Block>

        <Block title="Editar y eliminar">
          <p>
            Los botones de edición están ocultos para que no elimine nada por accidente. Haga clic
            en el icono del engranaje situado sobre la lista (<Ui>Editar categorías</Ui>) para
            mostrar:
          </p>
          <Bullets>
            <li>
              <strong>junto a una cita:</strong> una etiqueta para cambiar las categorías de la cita
              y una papelera para eliminarla (se le pedirá confirmación);
            </li>
            <li>
              <strong>junto a una categoría:</strong> un lápiz para cambiarle el nombre y una
              papelera para eliminarla.
            </li>
          </Bullets>
          <p>
            También puede añadir una categoría con <Ui>Añadir categoría</Ui>, debajo de la lista.
            Cuando termine, vuelva a hacer clic en el engranaje.
          </p>
          <Note warn>
            <strong>Conviene saberlo.</strong> Solo se puede eliminar una categoría que no tenga
            citas, así que antes cambie de categoría o elimine esas citas. Los nombres de las
            categorías no se pueden repetir. El texto de una cita guardada no se puede modificar:
            elimínela y cree una nueva.
          </Note>
        </Block>
      </Section>

      <Section id="pytannia" title="Preguntas frecuentes">
        <div className="flex flex-col gap-2">
          <Faq question="No aparece la barra con «Copiar» y «Crear una cita»">
            Compruebe que ha iniciado sesión y que la selección empieza y termina dentro del texto
            de los versículos, no en el título de un capítulo ni en un espacio vacío. Después,
            vuelva a seleccionar el texto.
          </Faq>
          <Faq question="No llega el mensaje de confirmación o para restablecer la contraseña">
            Espere unos minutos y revise la carpeta de correo no deseado. Asegúrese de haber escrito
            bien su correo electrónico. Si espera el mensaje de confirmación, intente iniciar sesión
            de nuevo: el sitio le enviará otro.
          </Faq>
          <Faq question="La búsqueda no encuentra nada">
            Pruebe con una palabra más corta o con otra terminación, y desmarque los libros y
            testamentos seleccionados. La búsqueda usa las palabras tal como están escritas en el
            texto, que conserva la ortografía antigua: por ejemplo, «Christo» en lugar de «Cristo» y
            «Moysés» en lugar de «Moisés».
          </Faq>
          <Faq question="¿Qué es el aviso de las cookies?">
            El sitio utiliza cookies de análisis para saber cómo se usa. Puede pulsar{' '}
            <strong>Aceptar</strong> o <strong>Rechazar</strong>; esto no afecta a la lectura ni a
            las citas.
          </Faq>
          <Faq question="Se han restablecido el tema y los colores">
            Estos ajustes se guardan en el navegador. Si ha borrado los datos del sitio, o lo ha
            abierto en otro navegador o en una ventana privada, vuelva a elegir el tema y el
            esquema.
          </Faq>
        </div>
      </Section>
    </article>
  );
}
