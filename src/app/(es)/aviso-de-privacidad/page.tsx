import type { Metadata } from "next";
import { alternates } from "@/i18n/routes";
import p from "@/components/ui/Pages.module.scss";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Aviso de privacidad integral de TriComedor Industrial Lagunero, S.A. de C.V.",
  alternates: alternates("privacy"),
};

// Texto integral entregado por TriComedor (Rev01, 8-dic-2026). No editar sin indicación del cliente o su asesor legal.
export default function Aviso() {
  return (
    <main className="page">
      <h1>Aviso de privacidad integral</h1>
      <p className={`lead ${p.intro}`}>Servicios de alimentación industrial · Torreón, Coahuila</p>
      <div className={p.prose}>
        <p>
          Protegemos su información con responsabilidad y transparencia. Este aviso describe cómo tratamos sus datos
          personales y cómo puede ejercer sus derechos.
        </p>

        <h2>01 Identidad del responsable</h2>
        <p>
          TriComedor Industrial Lagunero, S.A. de C.V. (TriComedor), RFC TIL230504N29, con domicilio en Blvd.
          Independencia 3699, local 21A, Col. El Fresno, Torreón, Coahuila, C.P. 27018, México, es responsable del
          tratamiento de sus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de
          los Particulares.
        </p>

        <h2>02 Datos personales tratados</h2>
        <p>
          Clientes y proveedores: identificación, contacto, información comercial, fiscal y, cuando corresponda,
          financiera y patrimonial.
        </p>
        <p>Candidatos: identificación, contacto, formación académica, experiencia profesional y currículum.</p>
        <p>
          Colaboradores: identificación, contacto, información laboral, fiscal, bancaria, datos de salud, fotografías,
          registros de asistencia, datos biométricos e imágenes de videovigilancia.
        </p>
        <p>Comensales: información de identificación necesaria para el servicio y registros de alergias alimentarias.</p>
        <p>
          Visitantes del sitio: datos proporcionados en formularios de contacto y bolsa de trabajo, así como información
          técnica de navegación, identificadores de cookies y actividad en el sitio.
        </p>

        <h2>03 Datos sensibles y consentimiento</h2>
        <p>
          Las alergias alimentarias de comensales y los datos de salud de colaboradores son datos sensibles. Se tratarán
          únicamente para prevenir riesgos alimentarios, atender necesidades de salud y seguridad laboral y cumplir
          obligaciones aplicables. Los datos biométricos se protegerán con medidas reforzadas y se tratarán como
          sensibles cuando corresponda. Se recabará consentimiento expreso y por escrito para datos sensibles, mediante
          firma o mecanismo de autenticación válido, salvo excepción legal. Para datos financieros o patrimoniales se
          solicitará consentimiento expreso cuando sea exigible. La publicación de este aviso no sustituye dichos
          consentimientos.
        </p>

        <h2>04 Finalidades primarias</h2>
        <p>
          Atender solicitudes de contacto y cotizaciones; gestionar relaciones comerciales, contratos, facturación,
          pagos y proveedores; prestar servicios de comedor industrial y prevenir riesgos derivados de alergias; atender
          quejas e incidencias; gestionar reclutamiento, contratación, nómina y obligaciones laborales; controlar
          asistencia mediante biométricos, identificación interna mediante fotografías y seguridad interna mediante
          videovigilancia de colaboradores; cumplir obligaciones fiscales, sanitarias y demás disposiciones aplicables.
          El tratamiento necesario para una relación jurídica o una obligación legal se realizará conforme a las
          excepciones de consentimiento previstas en la ley; en los demás casos se obtendrá el consentimiento
          correspondiente.
        </p>

        <h2>05 Finalidades secundarias y negativa</h2>
        <p>
          Podremos utilizar datos de contacto para enviar publicidad, promociones y novedades sobre nuestros servicios,
          así como analizar la navegación, medir campañas publicitarias y, cuando se habilite, personalizar anuncios y
          realizar remarketing. Estas finalidades no son indispensables para la relación principal. Puede negarse desde
          el momento de la recopilación o posteriormente enviando un correo a contacto@tricomedor.com con el asunto
          “Negativa a finalidades secundarias”, indicando las finalidades que desea excluir. Su negativa no afectará el
          servicio ni la evaluación de su candidatura. Las cookies no esenciales se gestionarán mediante las preferencias
          del sitio.
        </p>

        <h2>06 Transferencias y proveedores tecnológicos</h2>
        <p>
          Podremos comunicar a las empresas clientes únicamente los datos de colaboradores necesarios para acreditar su
          identidad, gestionar el acceso a planta y cumplir las obligaciones del servicio. No se contempla compartir
          registros de alergias de comensales con clientes. Las fotografías, biométricos y grabaciones de videovigilancia
          se destinan al uso interno, sin perjuicio de requerimientos legales. También podrán comunicarse datos a
          autoridades competentes cuando exista obligación legal. Las transferencias que no estén amparadas por una
          excepción legal requerirán consentimiento previo; puede manifestar su negativa por correo a
          contacto@tricomedor.com.
        </p>
        <p>
          TriComedor utiliza Wix para alojamiento y gestión del sitio y sus formularios. Podrá contratar despachos
          contables para contabilidad, nómina y cumplimiento fiscal; despachos jurídicos para asesoría, contratos y
          defensa de derechos; y proveedores de relojes checadores y videovigilancia para soporte y mantenimiento de
          sistemas internos. Su acceso a datos se limitará a lo necesario para el servicio. Cuando actúen por cuenta de
          TriComedor, deberán sujetarse a instrucciones, confidencialidad y medidas de seguridad. El procesamiento podrá
          realizarse en México o en el extranjero.
        </p>
        <p>
          Cuando Google, Meta u otros proveedores actúen como responsables independientes, la comunicación de
          identificadores y datos de navegación para analítica o publicidad podrá constituir una transferencia nacional
          o internacional. Se solicitará consentimiento previo cuando sea exigible; la persona titular podrá aceptar o
          rechazar estas transferencias mediante las preferencias del sitio o por correo a contacto@tricomedor.com. No
          se enviarán datos de salud, alergias, biométricos, expedientes laborales ni grabaciones a plataformas
          publicitarias o de analítica. Las demás transferencias a responsables independientes se limitarán a las
          finalidades informadas y se sujetarán a los artículos 35 y 36 de la ley aplicable.
        </p>

        <h2>07 Derechos ARCO y procedimiento</h2>
        <p>
          Puede solicitar acceso, rectificación, cancelación u oposición al tratamiento de sus datos personales ante la
          Dirección Administrativa, mediante contacto@tricomedor.com o en el domicilio indicado. Incluya nombre, medio
          para recibir respuesta, acreditación de identidad y, en su caso, representación, descripción de los datos y
          derecho que desea ejercer, así como información que facilite su localización. Para rectificación, indique los
          cambios y aporte documentación de respaldo.
        </p>
        <p>
          Se comunicará la determinación dentro de un máximo de 20 días hábiles desde la recepción de la solicitud y, si
          procede, se hará efectiva dentro de los 15 días hábiles siguientes. Los plazos podrán ampliarse una sola vez
          por un periodo igual cuando exista justificación legal. El ejercicio es gratuito, salvo costos permitidos por
          ley.
        </p>

        <h2>08 Revocación y limitación del uso</h2>
        <p>
          Puede revocar su consentimiento o solicitar la limitación del uso o divulgación de sus datos mediante el mismo
          correo y procedimiento de identificación indicado para derechos ARCO. Indique el tratamiento que desea detener
          o limitar. La revocación no tendrá efectos retroactivos y estará sujeta a las obligaciones legales que exijan
          conservar o tratar determinados datos. La Dirección Administrativa comunicará la respuesta y las medidas
          procedentes.
        </p>

        <h2>09 Cookies y tecnologías de navegación</h2>
        <p>
          El sitio utiliza Wix y herramientas de analítica; se prevé incorporar Google Analytics para medir visitas e
          interacciones y herramientas de Meta para medir campañas, atribuir conversiones y, cuando se habilite,
          personalizar publicidad. Estas tecnologías pueden recabar identificadores, dirección IP, características del
          navegador, páginas visitadas y eventos de navegación. Las cookies esenciales permiten el funcionamiento y
          seguridad del sitio. Las analíticas y publicitarias se activarán únicamente tras la aceptación de la persona
          visitante mediante el mecanismo de preferencias del sitio, donde podrá rechazar o retirar su autorización.
          También puede bloquearlas o eliminarlas desde su navegador, aunque algunas funciones podrían verse afectadas.
          La configuración de cookies informará los proveedores, categorías y duración de las tecnologías efectivamente
          habilitadas.
        </p>

        <h2>10 Seguridad, conservación y cambios</h2>
        <p>
          TriComedor establecerá medidas administrativas, técnicas y físicas para proteger la información, restringir
          accesos y mantener la confidencialidad. Los datos se conservarán durante el periodo necesario para las
          finalidades informadas y las obligaciones legales, y posteriormente se bloquearán o eliminarán según
          corresponda. Los cambios al aviso se comunicarán en www.tricomedor.com, en el apartado Aviso de Privacidad, y
          por otros medios cuando la ley lo requiera. Se recabará nuevo consentimiento cuando resulte necesario.
        </p>

        <h2>11 Contacto</h2>
        <p>
          Dirección Administrativa | TriComedor
          <br />
          contacto@tricomedor.com · +52 871 793 3174
          <br />
          Blvd. Independencia 3699, local 21A, Col. El Fresno, Torreón, Coahuila, C.P. 27018.
          <br />
          www.tricomedor.com
        </p>
        <p className={p.meta}>
          Versión propuesta: 8 de diciembre de 2026. Fecha de entrada en vigor: por confirmar.
        </p>
      </div>
    </main>
  );
}
