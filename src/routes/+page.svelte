<script lang="ts">
  import { onMount } from 'svelte'
  import Gallery from '#lib/components/Gallery.svelte'
  import { metadata, sites } from '#lib/data/index.ts'
  import { locale, supLocales } from '#lib/i18n/index.ts'
  import { resolveProfile } from '#lib/profile.ts'
  import { localizedSeo } from '#lib/seo.ts'
  import { galleryJsonLD } from '#lib/data.ts'
  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  const titleName = $derived(
    data.name || metadata.profile.name || metadata.profile.login || 'GitHub'
  )
  const seo = $derived(localizedSeo(data.seo, data.seo.translations, $locale, titleName))
  const pageTitle = $derived(seo.title)
  const pageDescription = $derived(seo.description)
  const sourceSeo = $derived(localizedSeo(data.seo, {}, 'en', titleName))
  const siteName = $derived(sourceSeo.title)
  const canonicalURL = 'https://uni-projects-demos.github.io/'
  const profile = $derived(resolveProfile(data.profile, metadata.profile, titleName))
  const displayMetadata = $derived({ ...metadata, profile })
  const imageAlt = $derived(`${profile.name || profile.login || titleName}'s GitHub avatar`)
  const jsonLd = $derived(galleryJsonLD(canonicalURL, titleName, profile, sourceSeo, supLocales))

  onMount(() => {
    if (!data.gaId) return
    const analytics = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
    const dataLayer = (analytics.dataLayer ??= [])
    function gtag(..._args: unknown[]): void {
      dataLayer.push(arguments)
    }
    analytics.gtag = gtag
    gtag('js', new Date())
    gtag('config', data.gaId)
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(data.gaId)}`
    document.head.append(script)
  })
</script>

<svelte:head>
  <title>{pageTitle}</title>
  <meta name="author" content={titleName} />
  {#if profile.login}
    <link rel="me" href={profile.profileUrl} />
  {/if}
  {#if profile.avatarUrl}
    <link rel="icon" href={profile.avatarUrl} />
    <link rel="apple-touch-icon" href={profile.avatarUrl} />
    <meta property="og:image" content={profile.avatarUrl} />
    <meta property="og:image:alt" content={imageAlt} />
    <meta name="twitter:image" content={profile.avatarUrl} />
    <meta name="twitter:image:alt" content={imageAlt} />
  {/if}
  <meta name="description" content={pageDescription} />
  <link rel="canonical" href={canonicalURL} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonicalURL} />
  <meta property="og:title" content={pageTitle} />
  <meta property="og:description" content={pageDescription} />
  <meta property="og:site_name" content={siteName} />
  {#if $locale === 'en' || !data.seo.translations[$locale]}
    <meta property="og:locale" content="en_NZ" />
  {/if}
  <meta name="twitter:url" content={canonicalURL} />
  <meta name="twitter:title" content={pageTitle} />
  <meta name="twitter:description" content={pageDescription} />
  {@html jsonLd}
</svelte:head>

<Gallery {sites} metadata={displayMetadata} {titleName} siteLinks={data.siteLinks} />
