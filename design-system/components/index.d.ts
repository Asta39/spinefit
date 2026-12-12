import type * as React from 'react';
export type IconName = 'chat' | 'phone' | 'check' | 'clock' | 'alert';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'tinted' | 'plain' | 'destructive'; size?: 'sm' | 'md' | 'lg'; icon?: IconName; label?: string; loading?: boolean; fullWidth?: boolean; href?: string }
export declare function Button(props: ButtonProps): React.ReactElement;
export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> { label: string; help?: string; error?: string; prefix?: string; optional?: boolean }
export declare function TextField(props: TextFieldProps): React.ReactElement;
export interface ChoiceOption { value: string; label: string; detail?: string; price?: string }
export interface ChoiceCardsProps { options: ChoiceOption[]; name?: string; legend?: string; value?: string; defaultValue?: string; onChange?: (value: string) => void }
export declare function ChoiceCards(props: ChoiceCardsProps): React.ReactElement;
export interface Slot { time: string; available?: boolean }
export interface SlotDay { id: string; weekday: string; date: string; slots: Slot[] }
export interface SlotPickerProps { days: SlotDay[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; emptyText?: string }
export declare function SlotPicker(props: SlotPickerProps): React.ReactElement;
export interface StepsProps { total?: number; current?: number; label?: string }
export declare function Steps(props: StepsProps): React.ReactElement;
export interface PriceRow { name: string; note?: string; price: string; each?: string }
export interface PriceTableProps { rows: PriceRow[]; caption?: string; itemHeading?: string; priceHeading?: string }
export declare function PriceTable(props: PriceTableProps): React.ReactElement;
export interface BookingBarProps { label?: string; detail?: string; bookHref?: string; onBook?: () => void; whatsappHref?: string; phoneHref?: string }
export declare function BookingBar(props: BookingBarProps): React.ReactElement;
export interface BadgeProps { tone?: 'neutral' | 'action' | 'success' | 'warning' | 'critical'; children?: React.ReactNode }
export declare function Badge(props: BadgeProps): React.ReactElement;
export interface LeadRowProps { name: string; source?: string; service?: string; status?: 'overdue' | 'due' | 'new' | 'booked' | 'waiting'; statusLabel?: string; due?: string; owner?: string; onOpen?: () => void }
export declare function LeadRow(props: LeadRowProps): React.ReactElement;
declare global { interface Window { Spinefit: { Button: typeof Button; TextField: typeof TextField; ChoiceCards: typeof ChoiceCards; SlotPicker: typeof SlotPicker; Steps: typeof Steps; PriceTable: typeof PriceTable; BookingBar: typeof BookingBar; Badge: typeof Badge; LeadRow: typeof LeadRow } } }
