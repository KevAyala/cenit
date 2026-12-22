import * as React from 'react';
type Tone = 'cool' | 'mid' | 'warm' | 'vivid' | 'deep' | 'gray' | 'gray-dark' | 'ink';
type Palette = 'iris' | 'medusa' | 'selva' | 'aqua' | 'cobalto' | 'grafito';
export interface HeadingProps { kicker?: string; light: string; strong: string; level?: 'h1' | 'h2' | 'h3'; }
export interface StatProps { value: string; text: string; tone?: 'cool' | 'vivid' | 'ink' | 'gray'; size?: 'l' | 'm'; }
/** Without groups it draws the original rings; with groups (outside in), the area of each ring is its value. */
export interface RingsProps { groups?: { value: number; color: Tone; strength?: number }[]; text?: string; palette?: Palette; }
export interface DotsProps { label: string; value: number; note?: string; tone?: Tone; }
export interface BarsProps { data: { text: string; value: number; display?: string; tone?: Tone }[]; max?: number; }
export interface ColumnProps { title: string; tone?: Tone; children?: React.ReactNode; }
export interface MarkerProps { title: string; detail?: string; number?: string | number; tone?: Tone; }
export interface StatusProps { level: 'ok' | 'review' | 'act' | 'unsure'; label?: string; light: string; strong: string; text: string; children?: React.ReactNode; }
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'color' | 'outline' | 'text' | 'danger'; size?: 's' | 'l'; icon?: string; iconEnd?: string; loading?: boolean; wide?: boolean; }
export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> { label: string; hint?: string; error?: string; }
export interface IconProps { name: string; size?: number; text?: string; }
export interface MotifProps { shape?: 'rings' | 'eclipse' | 'arches' | 'mosaic' | 'waves' | 'orbits' | 'grid' | 'pillars'; palette?: Palette; invert?: boolean; text?: string; }
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icon: string; text: string; }
export interface SegmentedProps { label: string; options: string[]; value?: string; onChange?: (o: string) => void; }
export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { label: string; hint?: string; }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> { label: string; options: string[]; }
export interface ChoiceProps extends React.InputHTMLAttributes<HTMLInputElement> { label: string; type?: 'checkbox' | 'radio'; }
export interface SwitchProps { label: string; on?: boolean; onChange?: (x: boolean) => void; }
export interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> { label: string; value: number; unit?: string; }
export interface NavbarProps { brand: string; links: { text: string; href?: string; current?: boolean }[]; children?: React.ReactNode; }
export interface TabsProps { initial?: number; tabs: { title: string; content: React.ReactNode }[]; }
export interface BreadcrumbsProps { path: string[]; }
export interface PaginationProps { total: number; page?: number; onChange?: (n: number) => void; }
export interface TabBarProps { sections: { icon: string; text: string }[]; current?: number; label?: string; onChange?: (i: number) => void; }
export interface FooterProps { color?: 'cool' | 'mid' | 'warm' | 'deep'; brand: string; note: string; groups: { title: string; links: string[] }[]; }
export interface CardProps { title: string; meta?: string; text?: string; media?: React.ReactNode; href?: string; boxed?: boolean; children?: React.ReactNode; }
export interface BadgeProps { variant?: 'solid' | 'outline'; icon?: string; children: React.ReactNode; }
export interface AccordionProps { items: { title: string; text: string }[]; open?: boolean; }
export interface QuoteProps { light: string; strong: string; author: string; }
export interface TableProps { title: string; columns: (string | { title: string; number?: boolean })[]; rows: React.ReactNode[][]; }
export interface ProgressProps { label: string; value: number; }
export interface LineChartProps { title: string; labels: string[]; series: { name: string; values: number[]; tone?: Tone }[]; }
export interface NoticeProps { level?: 'info' | 'ok' | 'review' | 'act'; title: string; text: string; }
export interface DialogProps { tone?: 'cool' | 'mid' | 'warm' | 'deep'; open?: boolean; inline?: boolean; light: string; strong: string; text: string; onClose?: () => void; children?: React.ReactNode; }
export interface SkeletonProps { lines?: 1 | 2 | 3; }
export interface EmptyStateProps { shape?: string; light: string; strong: string; text: string; children?: React.ReactNode; }
export interface PhotoProps { src: string; alt: string; treatment?: 'natural' | 'gray' | 'duotone' | 'warm' | 'blend' | 'levels' | 'halftone'; shape?: 'rect' | 'circle' | 'arch' | 'leaf' | 'quarter'; palette?: Palette; ratio?: string; caption?: string; brightness?: number; contrast?: number; dotSize?: number; }
export interface PhotoEditorProps { src: string; }
type Color = 'paper' | 'cool' | 'mid' | 'warm' | 'vivid' | 'deep';
export interface FillProps { color?: Color; height?: number | string; palette?: Palette; children?: React.ReactNode; }
export interface SceneProps { shape?: 'discs' | 'eclipse' | 'arches' | 'rings' | 'waves' | 'grid'; background?: Color; height?: number | string; palette?: Palette; children?: React.ReactNode; }
export interface MosaicProps { cols: number; cell: number; palette?: Palette; cells: { colSpan?: number; rowSpan?: number; background?: Color; figure?: 'quarter' | 'half' | 'leaf' | 'triangle' | 'arch' | 'circle' | 'ring'; color?: Color; turn?: 0 | 1 | 2 | 3; radius?: number; src?: string; alt?: string; treatment?: string; content?: React.ReactNode }[]; }
export interface PillarsProps { title: string; data: { label: string; value: number; display?: string; tone?: Tone }[]; }

export function Scene(props: SceneProps): React.ReactElement | null;
export function Mosaic(props: MosaicProps): React.ReactElement | null;
export function Motif(props: MotifProps): React.ReactElement | null;
export function Rings(props: RingsProps): React.ReactElement | null;
export function Fill(props: FillProps): React.ReactElement | null;
export function Photo(props: PhotoProps): React.ReactElement | null;
export function PhotoEditor(props: PhotoEditorProps): React.ReactElement | null;
export function Icon(props: IconProps): React.ReactElement | null;
export function Button(props: ButtonProps): React.ReactElement | null;
export function IconButton(props: IconButtonProps): React.ReactElement | null;
export function Segmented(props: SegmentedProps): React.ReactElement | null;
export function Field(props: FieldProps): React.ReactElement | null;
export function TextArea(props: TextAreaProps): React.ReactElement | null;
export function Select(props: SelectProps): React.ReactElement | null;
export function Choice(props: ChoiceProps): React.ReactElement | null;
export function Switch(props: SwitchProps): React.ReactElement | null;
export function Slider(props: SliderProps): React.ReactElement | null;
export function Navbar(props: NavbarProps): React.ReactElement | null;
export function Tabs(props: TabsProps): React.ReactElement | null;
export function Breadcrumbs(props: BreadcrumbsProps): React.ReactElement | null;
export function Pagination(props: PaginationProps): React.ReactElement | null;
export function TabBar(props: TabBarProps): React.ReactElement | null;
export function Footer(props: FooterProps): React.ReactElement | null;
export function Heading(props: HeadingProps): React.ReactElement | null;
export function Card(props: CardProps): React.ReactElement | null;
export function Column(props: ColumnProps): React.ReactElement | null;
export function Badge(props: BadgeProps): React.ReactElement | null;
export function Marker(props: MarkerProps): React.ReactElement | null;
export function Accordion(props: AccordionProps): React.ReactElement | null;
export function Quote(props: QuoteProps): React.ReactElement | null;
export function Stat(props: StatProps): React.ReactElement | null;
export function Bars(props: BarsProps): React.ReactElement | null;
export function Pillars(props: PillarsProps): React.ReactElement | null;
export function LineChart(props: LineChartProps): React.ReactElement | null;
export function Dots(props: DotsProps): React.ReactElement | null;
export function Progress(props: ProgressProps): React.ReactElement | null;
export function Table(props: TableProps): React.ReactElement | null;
export function Status(props: StatusProps): React.ReactElement | null;
export function Notice(props: NoticeProps): React.ReactElement | null;
export function Dialog(props: DialogProps): React.ReactElement | null;
export function Skeleton(props: SkeletonProps): React.ReactElement | null;
export function EmptyState(props: EmptyStateProps): React.ReactElement | null;
