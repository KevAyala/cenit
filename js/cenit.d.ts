import * as React from 'react';
type Tono = 'frio' | 'medio' | 'calido' | 'intenso' | 'hondo' | 'gris' | 'gris-oscuro' | 'tinta';
type Combo = 'iris' | 'medusa' | 'selva' | 'aqua' | 'cobalto' | 'grafito';
export interface TituloProps { kicker?: string; ligera: string; fuerte: string; nivel?: 'h1' | 'h2' | 'h3'; }
export interface CifraProps { valor: string; texto: string; tono?: 'frio' | 'intenso' | 'tinta' | 'gris'; tamano?: 'l' | 'm'; }
/** Sin grupos dibuja los anillos originales; con grupos (de afuera hacia adentro) el área de cada anillo es su valor. */
export interface AnillosProps { grupos?: { valor: number; color: Tono; fuerza?: number }[]; texto?: string; combo?: Combo; }
export interface PuntosProps { etiqueta: string; valor: number; nota?: string; tono?: Tono; }
export interface BarrasProps { datos: { texto: string; valor: number; mostrar?: string; tono?: Tono }[]; max?: number; }
export interface ColumnaProps { titulo: string; tono?: Tono; children?: React.ReactNode; }
export interface EtiquetaProps { titulo: string; detalle?: string; numero?: string | number; tono?: Tono; }
export interface EstadoProps { nivel: 'orden' | 'revisar' | 'atender' | 'duda'; rotulo?: string; ligera: string; fuerte: string; texto: string; children?: React.ReactNode; }
export interface BotonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variante?: 'primario' | 'color' | 'contorno' | 'texto' | 'peligro'; tamano?: 's' | 'l'; icono?: string; iconoFin?: string; cargando?: boolean; ancho?: boolean; }
export interface CampoProps extends React.InputHTMLAttributes<HTMLInputElement> { etiqueta: string; ayuda?: string; error?: string; }
export interface IconoProps { nombre: string; tamano?: number; texto?: string; }
export interface MotivoProps { forma?: 'anillos' | 'eclipse' | 'arcos' | 'mosaico' | 'ondas' | 'orbitas' | 'rejilla' | 'pilares'; combo?: Combo; invertir?: boolean; texto?: string; }
export interface BotonIconoProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icono: string; texto: string; }
export interface SegmentoProps { etiqueta: string; opciones: string[]; valor?: string; alCambiar?: (o: string) => void; }
export interface AreaTextoProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { etiqueta: string; ayuda?: string; }
export interface SelectorProps extends React.SelectHTMLAttributes<HTMLSelectElement> { etiqueta: string; opciones: string[]; }
export interface OpcionProps extends React.InputHTMLAttributes<HTMLInputElement> { etiqueta: string; type?: 'checkbox' | 'radio'; }
export interface InterruptorProps { etiqueta: string; activo?: boolean; alCambiar?: (x: boolean) => void; }
export interface DeslizadorProps extends React.InputHTMLAttributes<HTMLInputElement> { etiqueta: string; value: number; unidad?: string; }
export interface NavegacionProps { marca: string; enlaces: { texto: string; href?: string; actual?: boolean }[]; children?: React.ReactNode; }
export interface PestanasProps { inicial?: number; pestanas: { titulo: string; contenido: React.ReactNode }[]; }
export interface MigasProps { ruta: string[]; }
export interface PaginacionProps { total: number; pagina?: number; alCambiar?: (n: number) => void; }
export interface BarraAppProps { secciones: { icono: string; texto: string }[]; actual?: number; etiqueta?: string; alCambiar?: (i: number) => void; }
export interface PieDePaginaProps { color?: 'frio' | 'medio' | 'calido' | 'hondo'; marca: string; nota: string; grupos: { titulo: string; enlaces: string[] }[]; }
export interface TarjetaProps { titulo: string; meta?: string; texto?: string; media?: React.ReactNode; href?: string; caja?: boolean; children?: React.ReactNode; }
export interface InsigniaProps { variante?: 'llena' | 'linea'; icono?: string; children: React.ReactNode; }
export interface AcordeonProps { preguntas: { titulo: string; texto: string }[]; abierto?: boolean; }
export interface CitaProps { ligera: string; fuerte: string; autor: string; }
export interface TablaProps { titulo: string; columnas: (string | { titulo: string; numero?: boolean })[]; filas: React.ReactNode[][]; }
export interface ProgresoProps { etiqueta: string; valor: number; }
export interface LineaProps { titulo: string; etiquetas: string[]; series: { nombre: string; valores: number[]; tono?: Tono }[]; }
export interface AvisoProps { nivel?: 'info' | 'orden' | 'revisar' | 'atender'; titulo: string; texto: string; }
export interface DialogoProps { tono?: 'frio' | 'medio' | 'calido' | 'hondo'; abierto?: boolean; fijo?: boolean; ligera: string; fuerte: string; texto: string; alCerrar?: () => void; children?: React.ReactNode; }
export interface CargaProps { lineas?: 1 | 2 | 3; }
export interface VacioProps { forma?: string; ligera: string; fuerte: string; texto: string; children?: React.ReactNode; }
export interface ImagenProps { src: string; alt: string; tratamiento?: 'natural' | 'gris' | 'duotono' | 'calido' | 'mezcla' | 'niveles' | 'trama'; forma?: 'recta' | 'circulo' | 'arco' | 'hoja' | 'cuarto'; combo?: Combo; proporcion?: string; pie?: string; brillo?: number; contraste?: number; trama?: number; }
export interface EditorImagenProps { src: string; }
type Color = 'papel' | 'frio' | 'medio' | 'calido' | 'intenso' | 'hondo';
export interface FondoProps { color?: Color; alto?: number | string; combo?: Combo; children?: React.ReactNode; }
export interface EscenaProps { forma?: 'discos' | 'eclipse' | 'arcos' | 'anillos' | 'ondas' | 'rejilla'; fondo?: Color; alto?: number | string; combo?: Combo; children?: React.ReactNode; }
export interface MosaicoProps { cols: number; celda: number; combo?: Combo; celdas: { ancho?: number; alto?: number; fondo?: Color; figura?: 'cuarto' | 'medio' | 'hoja' | 'triangulo' | 'arco' | 'circulo' | 'anillo'; color?: Color; giro?: 0 | 1 | 2 | 3; radio?: number; src?: string; alt?: string; tratamiento?: string; contenido?: React.ReactNode }[]; }
export interface PilaresProps { titulo: string; datos: { etiqueta: string; valor: number; mostrar?: string; tono?: Tono }[]; }

export function Escena(props: EscenaProps): React.ReactElement | null;
export function Mosaico(props: MosaicoProps): React.ReactElement | null;
export function Motivo(props: MotivoProps): React.ReactElement | null;
export function Anillos(props: AnillosProps): React.ReactElement | null;
export function Fondo(props: FondoProps): React.ReactElement | null;
export function Imagen(props: ImagenProps): React.ReactElement | null;
export function EditorImagen(props: EditorImagenProps): React.ReactElement | null;
export function Icono(props: IconoProps): React.ReactElement | null;
export function Boton(props: BotonProps): React.ReactElement | null;
export function BotonIcono(props: BotonIconoProps): React.ReactElement | null;
export function Segmento(props: SegmentoProps): React.ReactElement | null;
export function Campo(props: CampoProps): React.ReactElement | null;
export function AreaTexto(props: AreaTextoProps): React.ReactElement | null;
export function Selector(props: SelectorProps): React.ReactElement | null;
export function Opcion(props: OpcionProps): React.ReactElement | null;
export function Interruptor(props: InterruptorProps): React.ReactElement | null;
export function Deslizador(props: DeslizadorProps): React.ReactElement | null;
export function Navegacion(props: NavegacionProps): React.ReactElement | null;
export function Pestanas(props: PestanasProps): React.ReactElement | null;
export function Migas(props: MigasProps): React.ReactElement | null;
export function Paginacion(props: PaginacionProps): React.ReactElement | null;
export function BarraApp(props: BarraAppProps): React.ReactElement | null;
export function PieDePagina(props: PieDePaginaProps): React.ReactElement | null;
export function Titulo(props: TituloProps): React.ReactElement | null;
export function Tarjeta(props: TarjetaProps): React.ReactElement | null;
export function Columna(props: ColumnaProps): React.ReactElement | null;
export function Insignia(props: InsigniaProps): React.ReactElement | null;
export function Etiqueta(props: EtiquetaProps): React.ReactElement | null;
export function Acordeon(props: AcordeonProps): React.ReactElement | null;
export function Cita(props: CitaProps): React.ReactElement | null;
export function Cifra(props: CifraProps): React.ReactElement | null;
export function Barras(props: BarrasProps): React.ReactElement | null;
export function Pilares(props: PilaresProps): React.ReactElement | null;
export function Linea(props: LineaProps): React.ReactElement | null;
export function Puntos(props: PuntosProps): React.ReactElement | null;
export function Progreso(props: ProgresoProps): React.ReactElement | null;
export function Tabla(props: TablaProps): React.ReactElement | null;
export function Estado(props: EstadoProps): React.ReactElement | null;
export function Aviso(props: AvisoProps): React.ReactElement | null;
export function Dialogo(props: DialogoProps): React.ReactElement | null;
export function Carga(props: CargaProps): React.ReactElement | null;
export function Vacio(props: VacioProps): React.ReactElement | null;
