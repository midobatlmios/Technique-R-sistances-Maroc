'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Info } from 'lucide-react'
import Image from 'next/image'
import { ConfigDrawing } from '@/components/config-drawing'
import { ProductArt } from '@/components/product-art'
import { getConfigPhoto, getTypePhotos, getVersionPhotos } from '@/lib/product-photos'
import { getProduct } from '@/lib/products'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { contact } from '@/lib/contact'
import { track } from '@/lib/track'
import {
  computed,
  configDefs,
  configToParams,
  defaultConfig,
  describe,
  formatNumber,
  getModels,
  quoteHref,
  voltages,
  whatsappText,
  withChoice,
  withModel,
  type Config,
  type ConfigType,
  type NumberField,
} from '@/lib/configurator'

function NumberControl({ field, value, onChange }: { field: NumberField; value: number; onChange: (n: number) => void }) {
  const [draft, setDraft] = useState(String(value))
  useEffect(() => setDraft(String(value)), [value])
  const id = `cfg-${field.key}`
  const commit = (raw: string) => {
    const n = Number(raw.replace(',', '.'))
    if (!Number.isFinite(n) || raw.trim() === '') return setDraft(String(value))
    onChange(Math.min(field.max, Math.max(field.min, n)))
  }
  const pct = ((value - field.min) / (field.max - field.min)) * 100
  return (
    <div className="cfg-control">
      <div className="cfg-control-head">
        <label htmlFor={id}>{field.label}</label>
        <span className="cfg-number">
          <input
            id={id}
            inputMode="decimal"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') commit(e.currentTarget.value) }}
            aria-describedby={`${id}-range`}
          />
          {field.unit && <span>{field.unit}</span>}
        </span>
      </div>
      <input
        type="range"
        className="cfg-range"
        min={field.min}
        max={field.max}
        step={field.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${field.label} (curseur)`}
        style={{ ['--pct' as string]: `${pct}%` }}
      />
      <small id={`${id}-range`} className="cfg-range-limits">
        <span>{formatNumber(field.min)}</span>
        <span>{formatNumber(field.max)}{field.unit ? ` ${field.unit}` : ''}</span>
      </small>
    </div>
  )
}

function Pills({ label, options, value, onChange }: { label: string; options: { value: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="cfg-pills">
      <legend>{label}</legend>
      <div>
        {options.map((o) => (
          <label key={o.value} className={o.value === value ? 'is-active' : undefined}>
            <input type="radio" name={label} value={o.value} checked={o.value === value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Configurator({ initial }: { initial: Config }) {
  const [config, setConfig] = useState<Config>(initial)
  const touched = useRef(false)
  const [compact, setCompact] = useState(false)
  // Main area: the photo when a product or model is picked, the plan as soon as a dimension changes.
  const [view, setView] = useState<'photo' | 'plan'>('photo')

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)')
    const sync = () => setCompact(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  const { def, current, load } = computed(config)
  const { dims, option, model } = describe(config)
  const models = getModels(def)
  const family = getProduct(def.productSlug)
  const photo = getConfigPhoto(def.productSlug, config.model, config.choice)
  const showPhoto = photo !== undefined && view === 'photo'
  const isModelPhoto = getTypePhotos(def.productSlug, config.model).length > 0 || getVersionPhotos(def.productSlug, config.model, config.choice).length > 0

  // Keep the URL in sync, so a configuration can be shared or bookmarked.
  useEffect(() => {
    if (!touched.current) return
    const url = `${window.location.pathname}?${configToParams(config).toString()}`
    window.history.replaceState(window.history.state, '', url)
  }, [config])

  const update = (patch: Partial<Config>) => {
    touched.current = true
    setConfig((c) => ({ ...c, ...patch }))
  }
  const pickType = (type: ConfigType) => {
    if (type === config.type) return
    touched.current = true
    setView('photo')
    setConfig((c) => ({ ...defaultConfig(type), voltage: c.voltage, quantity: c.quantity }))
  }
  const powerField: NumberField | undefined = def.power && { key: 'p', label: 'Puissance', short: 'P', unit: 'W', ...def.power }
  const whatsappHref = `${contact.whatsappHref.split('?')[0]}?text=${encodeURIComponent(whatsappText(config))}`

  return (
    <div className="cfg">
      <div className="cfg-stage">
        <div className="cfg-plan cfg-main">
          <div className="cfg-view" role="group" aria-label="Affichage">
            <button type="button" aria-pressed={showPhoto} disabled={!photo} onClick={() => setView('photo')}>Photo</button>
            <button type="button" aria-pressed={!showPhoto} onClick={() => setView('plan')}>Plan</button>
          </div>
          {/* The plan stays in place under the photo: the area keeps the same size when switching. */}
          <div className={showPhoto ? 'cfg-main-hidden' : undefined}>
            <ConfigDrawing config={config} compact={compact} />
          </div>
          {showPhoto && (
            <div className="cfg-main-photo">
              <Image
                key={photo.src}
                className={photo.cover ? 'is-cover' : undefined}
                src={photo.src}
                alt={photo.alt}
                fill
                loading="eager"
                sizes="(max-width: 1000px) 100vw, 680px"
              />
            </div>
          )}
        </div>
        <dl className="cfg-sheet" aria-live="polite">
          {model && <div><dt>Modèle</dt><dd>{model.name}</dd></div>}
          <div><dt>Dimensions</dt><dd>{dims}{option ? ` · ${option}` : ''}</dd></div>
          {def.power && <div><dt>Alimentation</dt><dd>{config.voltage} · {formatNumber(config.power, 0)} W</dd></div>}
          {current !== undefined && <div><dt>Intensité</dt><dd>≈ {formatNumber(current, 2)} A</dd></div>}
          {load !== undefined && <div><dt>Charge surfacique</dt><dd>≈ {formatNumber(load, 2)} W/cm²</dd></div>}
        </dl>
        {family && (
          <div className={photo ? 'cfg-photo cfg-photo-text' : 'cfg-photo'}>
            {!photo && <div className="cfg-photo-img"><ProductArt name={model?.art ?? family.art} /></div>}
            <div className="cfg-photo-caption">
              <strong>{model?.name ?? family.title}</strong>
              <span>{!photo ? 'Illustration · photo du produit à venir' : model && !isModelPhoto ? `Photo du produit : ${family.title}` : family.title}</span>
              <Link href={model ? `/produits/${family.slug}/${model.slug}` : `/produits/${family.slug}`}>
                Voir la fiche <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="cfg-panel">
        <fieldset className="cfg-types">
          <legend>1. Produit</legend>
          <div>
            {configDefs.map((d, i) => (
              <button
                key={d.type}
                type="button"
                className={d.type === config.type ? 'is-active' : undefined}
                aria-pressed={d.type === config.type}
                onClick={() => pickType(d.type)}
              >
                <small>{String(i + 1).padStart(2, '0')}</small>
                {d.name}
              </button>
            ))}
          </div>
          <p className="cfg-hint">{def.hint}</p>
        </fieldset>

        {models.length > 1 && (
          <div className="cfg-group cfg-models">
            <h3>2. Modèle</h3>
            <Pills
              label="Modèle"
              options={models.map((m) => ({ value: m.slug, label: m.name }))}
              value={config.model}
              onChange={(v) => { touched.current = true; setView('photo'); setConfig((c) => withModel(c, v)) }}
            />
            {model && (
              <p className="cfg-hint">
                {model.text}{' '}
                <Link href={`/produits/${def.productSlug}/${model.slug}`}>Voir la fiche du modèle</Link>
              </p>
            )}
          </div>
        )}

        <div className="cfg-group">
          <h3>{models.length > 1 ? 3 : 2}. Dimensions</h3>
          {def.dims.map((f) => (
            <NumberControl key={f.key} field={f} value={config.values[f.key]} onChange={(n) => { setView('plan'); update({ values: { ...config.values, [f.key]: n } }) }} />
          ))}
          {def.choice && <Pills label={def.choice.label} options={def.choice.options} value={config.choice} onChange={(v) => { touched.current = true; setView(getVersionPhotos(def.productSlug, config.model, v).length ? 'photo' : 'plan'); setConfig((c) => withChoice(c, v)) }} />}
        </div>

        <div className="cfg-group">
          <h3>{models.length > 1 ? 4 : 3}. {powerField ? 'Alimentation' : 'Quantité'}</h3>
          {powerField && (
            <>
              <Pills label="Tension" options={voltages.map((v) => ({ value: v.value, label: v.value }))} value={config.voltage} onChange={(v) => update({ voltage: v })} />
              <NumberControl field={powerField} value={config.power} onChange={(n) => update({ power: n })} />
            </>
          )}
          <div className="cfg-control cfg-qty">
            <label htmlFor="cfg-q">Quantité</label>
            <span className="cfg-number">
              <input
                id="cfg-q"
                type="number"
                min={1}
                value={config.quantity}
                onChange={(e) => update({ quantity: Math.max(1, Math.round(Number(e.target.value) || 1)) })}
              />
              <span>pcs</span>
            </span>
          </div>
        </div>

        <div className="cfg-actions">
          <Link className="btn btn-red" href={quoteHref(config)} onClick={() => track('configurateur', { produit: def.name })}>
            Demander le devis de cette pièce <ArrowRight size={18} />
          </Link>
          <a className="btn btn-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
            <WhatsAppIcon size={20} /> Envoyer sur WhatsApp
          </a>
        </div>
        <p className="cfg-disclaimer">
          <Info size={16} />
          <span>
            Plan et valeurs indicatifs : notre bureau technique vérifie chaque configuration avant le devis.
            Une forme ou une dimension hors de ces plages ? <Link href="/contact">Décrivez-la dans votre demande</Link>.
          </span>
        </p>
      </div>
    </div>
  )
}
