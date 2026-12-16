import {Image} from 'next-sanity/image'
import {dataset, projectId} from '@/sanity/env'
import type {Home} from '@/lib/sections'

type PhotoProps = {
  photo: Home['photo'] | null | undefined
  sizes: string
  className?: string
  preload?: boolean
}

/**
 * Fills its (positioned) parent with a Sanity photo: resized by Sanity's CDN,
 * cropped around the hotspot set in the Studio, blurred while loading.
 */
export function Photo({photo, sizes, className = '', preload}: PhotoProps) {
  if (!photo?.asset) return null

  return (
    <Image
      src={photo}
      projectId={projectId}
      dataset={dataset}
      alt={photo.alt ?? ''}
      fill
      sizes={sizes}
      preload={preload}
      placeholder={photo.asset.metadata?.lqip ? 'blur' : 'empty'}
      className={`object-cover ${className}`}
    />
  )
}
