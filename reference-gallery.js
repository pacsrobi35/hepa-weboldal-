/* Published references stay in the CMS; grouping and smaller copies are presentation only. */
(() => {
  'use strict';
  const labels = { konyha: 'Konyhabútor', gardrob: 'Gardrób', eloszoba: 'Előszobabútor',
    furdo: 'Fürdőszobabútor', nappali: 'Nappali bútor', egyedi: 'Egyedi bútor' };
  const portfolioPhotoSizes = '(max-width: 580px) calc(100vw - 32px), (max-width: 850px) calc((100vw - 60px) / 2), 400px';
  const kitchenProjects = [
    { key: 'bezs', title: 'Bézs konyha, letisztult vonalakkal', ids: [60] },
    { key: 'feher-sziget', title: 'Fehér konyha szigettel', ids: [11] },
    { key: 'vilagos-pult', title: 'Világos konyha nyitott polcos pulttal', ids: [52, 50, 51, 49] },
    { key: 'feher-fa', title: 'Fehér konyha fa hátfallal', ids: [59] },
    { key: 'fa-szurke', title: 'Fa hatású konyha szürke frontokkal', ids: [18, 17, 16, 14, 15] },
    { key: 'fa-fekete', title: 'Fa hatású konyha fekete felsőkkel', ids: [22, 25, 23, 26, 24, 10] },
    { key: 'tetoter', title: 'Tetőtéri konyha méretre készítve', ids: [12] },
    { key: 'etkezopult', title: 'Fehér konyha étkezőpulttal', ids: [13] },
    { key: 'szurke-sziget', title: 'Szürke konyha étkezőszigettel', ids: [21, 20, 19] },
    { key: 'tarolos-sziget', title: 'Tárolós konyhasziget', ids: [55, 53, 54] },
    { key: 'fa-sarok', title: 'Fa hatású sarokkonyha', ids: [57, 58] },
    { key: 'klasszikus', title: 'Klasszikus fehér sarokkonyha', ids: [56] },
    { key: 'feher-sarok', title: 'Fehér sarokkonyha sötét hátfallal', ids: [64, 65] }
  ];
  const otherProjects = [
    { key: 'terelvalaszto', title: 'Mintás térelválasztó', ids: [31, 32, 28] },
    { key: 'ulopados-eloszoba', title: 'Világos előszobabútor ülőpaddal', ids: [29, 30] },
    { key: 'tukros-gardrob', title: 'Szürke gardrób tükrös tolóajtóval', ids: [47, 48] },
    { key: 'fa-gardrob', title: 'Fa hatású gardrób fekete kerettel', ids: [61, 62, 63] },
    { key: 'fa-furdoszoba', title: 'Fa hatású fürdőszobabútor', ids: [34, 35] },
    { key: 'fa-eloszoba', title: 'Fa hatású előszoba', ids: [43] },
    { key: 'tukros-eloszoba', title: 'Világos előszoba tükörrel', ids: [44] },
    { key: 'ablak-alatti-gardrob', title: 'Gardrób ablak alatti fiókokkal', ids: [46] },
    { key: 'fiokos-tevebutor', title: 'Fehér, fiókos tévébútor', ids: [33] },
    { key: 'tarolofal', title: 'Polcos és fiókos tárolófal', ids: [45] },
    { key: 'mosokonyha', title: 'Mosókonyhai beépített bútor', ids: [66] }
  ];
  const portfolioProjects = [
    { key: 'gardrob', category: 'gardrob', kind: 'Gardrób',
      title: 'Faltól falig beépített gardrób',
      description: 'Teljes falat kihasználó tároló, belül polcokkal és kihúzható fiókokkal.',
      album: 'Külső és belső nézet',
      photos: [
        [36, 'Elkészült gardrób', 'Világos beépített, faltól falig érő gardrób zárt ajtókkal'],
        [38, 'Polcok és fiókok belül', 'A nyitott gardrób belseje polcokkal és kihúzott fiókokkal'],
        [37, 'A gardrób másik nézetből', 'A világos gardrób ajtói oldalnézetből']
      ] },
    { key: 'vilagos', category: 'konyha', kind: 'Konyhabútor',
      title: 'Világos U alakú konyha',
      description: 'Világos frontok és három oldalon végigfutó munkapult.',
      photos: [[60, 'Elkészült konyha', 'Világos U alakú konyha egységes bézs frontokkal']] },
    { key: 'nappali', category: 'nappali', kind: 'Nappali bútor',
      title: 'Nappalibútor kandallóval',
      description: 'Egységes falburkolat a tévé és a kandalló körül, zárt tárolókkal.',
      photos: [[27, 'Elkészült nappalibútor', 'Fehér nappalibútor tévével és beépített kandallóval']] }
  ];

  function partitionPortfolioImages(images) {
    const available = new Map(images.map(photo => [Number(photo.id), photo]));
    const used = new Set();
    const featured = portfolioProjects.flatMap(project => {
      const photos = project.photos.flatMap(([id, caption, alt]) => {
        const photo = available.get(id);
        if (photo?.category !== project.category) return [];
        used.add(id);
        return [{ ...photo, caption, alt: photo.alt || alt }];
      });
      return photos.length ? [{ ...project, photos }] : [];
    });
    return { featured, archive: images.filter(photo => !used.has(Number(photo.id))) };
  }

  function groupReferenceImages(images, projects) {
    const remaining = new Map(images.map(photo => [Number(photo.id), photo]));
    const groups = [];
    for (const project of projects) {
      const photos = [];
      for (const id of project.ids) {
        const photo = remaining.get(id);
        if (!photo) continue;
        photos.push(photo);
        remaining.delete(id);
      }
      if (photos.length) groups.push({ ...project, photos });
    }
    // Keep newly published photos visible until they have an assigned project.
    for (const photo of remaining.values()) {
      groups.push({ key: `${photo.category}-${photo.id}`, title: labels[photo.category] || 'Egyedi bútor', photos: [photo] });
    }
    return groups;
  }

  function groupKitchenImages(images) {
    return groupReferenceImages(images, kitchenProjects);
  }

  function groupPortfolioArchive(images) {
    const kitchens = groupKitchenImages(images.filter(photo => photo.category === 'konyha'));
    const others = groupReferenceImages(images.filter(photo => photo.category !== 'konyha'), otherProjects);
    const projects = [];
    for (let i = 0; i < Math.max(kitchens.length, others.length); i++) {
      if (kitchens[i]) projects.push(kitchens[i]);
      if (others[i]) projects.push(others[i]);
    }
    return projects;
  }

  function imageSources(reference, variants = {}) {
    const variant = variants[String(reference.id)];
    // A replaced CMS image must never be overridden by an older optimized copy.
    if (!variant || variant.original !== reference.url) return { thumbnail: reference.url, full: reference.url };
    return { ...variant, thumbnail: variant.medium, full: variant.full || reference.url };
  }

  function photoButton(reference, alt, variants, cover = false, sizes) {
    const sources = imageSources(reference, variants);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = cover ? 'gallery-item reference-project-cover' : 'gallery-item';
    button.dataset.referenceId = String(reference.id);
    button.dataset.full = sources.full;
    button.setAttribute('aria-label', `${alt} nagyítása`);
    const image = document.createElement('img');
    image.alt = reference.alt || alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    if (sources.width && sources.height) {
      image.width = sources.width;
      image.height = sources.height;
      const candidates = new Map([[sources.smallWidth, sources.small], [sources.mediumWidth, sources.medium],
        [sources.width, sources.full]]);
      image.srcset = [...candidates].filter(([width, url]) => width && url)
        .map(([width, url]) => `${url} ${width}w`).join(', ');
      image.sizes = sizes || (cover
        ? '(max-width: 640px) calc(100vw - 48px), (max-width: 1100px) calc((100vw - 96px) / 2), 560px'
        : '(max-width: 640px) calc((100vw - 76px) / 2), 240px');
    }
    image.addEventListener('error', () => {
      if (image.dataset.originalFallback === 'true' || sources.thumbnail === reference.url) return;
      image.dataset.originalFallback = 'true';
      image.removeAttribute('srcset');
      image.removeAttribute('sizes');
      image.src = reference.url;
      button.dataset.full = reference.url;
    });
    image.src = sources.thumbnail;
    button.append(image);
    return button;
  }

  function projectCard(project, variants, sizes) {
    const card = document.createElement('article');
    card.className = 'reference-project';
    card.dataset.referenceProject = project.key;
    card.append(photoButton(project.photos[0], project.title, variants, true, sizes));
    const body = document.createElement('div');
    body.className = 'reference-project-body';
    const heading = document.createElement('h3');
    heading.textContent = project.title;
    body.append(heading);
    const hint = document.createElement('p');
    hint.className = 'reference-project-hint';
    hint.textContent = project.photos.length === 1 ? 'A kép kattintással nagyítható.'
      : `${project.photos.length} fotó erről a munkánkról · Kattintson a nagyításhoz!`;
    body.append(hint);
    if (project.photos.length > 1) {
      const details = document.createElement('details');
      details.className = 'reference-project-details';
      const summary = document.createElement('summary');
      summary.textContent = `További ${project.photos.length - 1} kép`;
      const gallery = document.createElement('div');
      gallery.className = 'reference-project-extra';
      project.photos.slice(1).forEach((photo, index) => {
        gallery.append(photoButton(photo, `${project.title} – ${index + 2}. nézet`, variants, false, sizes));
      });
      details.append(summary, gallery);
      body.append(details);
    }
    card.append(body);
    return card;
  }

  function kitchenGallery(images, variants) {
    const root = document.createElement('div');
    root.className = 'reference-project-list';
    const groups = groupKitchenImages(images);
    const featured = document.createElement('div');
    featured.className = 'reference-project-grid';
    groups.slice(0, 6).forEach(project => featured.append(projectCard(project, variants)));
    root.append(featured);
    if (groups.length > 6) {
      const details = document.createElement('details');
      details.className = 'reference-more-projects';
      const summary = document.createElement('summary');
      summary.textContent = `További ${groups.length - 6} munkánk megtekintése`;
      const more = document.createElement('div');
      more.className = 'reference-project-grid';
      groups.slice(6).forEach(project => more.append(projectCard(project, variants)));
      details.append(summary, more);
      root.append(details);
    }
    return root;
  }

  function portfolioFigure(photo, variants, cover) {
    const figure = document.createElement('figure');
    const button = photoButton(photo, photo.caption, variants, cover, portfolioPhotoSizes);
    button.className = cover ? 'portfolio-photo' : 'portfolio-extra-photo';
    button.dataset.lightbox = '';
    const caption = document.createElement('figcaption');
    caption.className = 'portfolio-caption';
    caption.textContent = photo.caption;
    figure.append(button, caption);
    return figure;
  }

  function portfolioCard(project, variants) {
    const card = document.createElement('article');
    card.className = `reference-project portfolio-card portfolio-card--${project.key}`;
    card.dataset.referenceProject = project.key;
    const title = document.createElement('h3');
    title.id = `portfolio-${project.key}-title`;
    title.textContent = project.title;
    card.setAttribute('aria-labelledby', title.id);
    card.append(portfolioFigure(project.photos[0], variants, true));

    const body = document.createElement('div');
    body.className = 'portfolio-card-body';
    const kind = document.createElement('p');
    kind.className = 'portfolio-kind';
    kind.textContent = project.kind;
    const description = document.createElement('p');
    description.className = 'portfolio-description';
    description.textContent = project.description;
    const actions = document.createElement('div');
    actions.className = 'portfolio-card-actions';
    if (project.photos.length > 1) {
      const album = document.createElement('details');
      album.className = 'portfolio-album';
      const summary = document.createElement('summary');
      summary.textContent = project.album;
      const photos = document.createElement('div');
      photos.className = 'portfolio-album-photos';
      photos.append(...project.photos.slice(1).map(photo => portfolioFigure(photo, variants, false)));
      album.append(summary, photos);
      actions.append(album);
    } else {
      const albumButton = document.createElement('button');
      albumButton.type = 'button';
      albumButton.dataset.portfolioAlbum = '';
      albumButton.textContent = 'Kép nagyítása';
      albumButton.setAttribute('aria-label', `Kép nagyítása – ${project.title}`);
      actions.append(albumButton);
    }
    const contact = document.createElement('a');
    contact.className = 'btn';
    contact.href = '#ajanlat';
    contact.textContent = 'Hasonló bútort szeretnék';
    contact.addEventListener('click', () => {
      const projectType = document.getElementById('project_type');
      if (projectType?.tagName === 'SELECT'
        && [...projectType.options].some(option => option.value === project.kind)) {
        projectType.value = project.kind;
      }
    });
    actions.append(contact);
    body.append(kind, title, description, actions);
    card.append(body);
    return card;
  }

  function renderPortfolio(featuredRoot, archiveRoot, images, variants) {
    const { featured, archive } = partitionPortfolioImages(images);
    const cards = featured.map(project => portfolioCard(project, variants));
    if (cards.length) featuredRoot.replaceChildren(...cards);
    else {
      const status = document.createElement('p');
      status.className = 'portfolio-status';
      status.textContent = archive.length ? 'A fotókat a További munkáink alatt találja.' : 'Jelenleg nincs közzétett referenciafotó.';
      featuredRoot.replaceChildren(status);
    }

    const more = groupPortfolioArchive(archive).map(project => projectCard(project, variants, portfolioPhotoSizes));
    if (more.length) archiveRoot.replaceChildren(...more);
    else archiveRoot.textContent = 'Jelenleg nincs további kép.';
  }

  function render(images, variants = {}) {
    const featuredRoot = document.getElementById('portfolio-featured');
    const archiveRoot = document.getElementById('portfolio-archive');
    if (featuredRoot && archiveRoot) {
      renderPortfolio(featuredRoot, archiveRoot, images, variants);
      return;
    }
    for (const [category, label] of Object.entries(labels)) {
      const categoryImages = images.filter(image => image.category === category);
      const container = document.getElementById(category);
      if (!categoryImages.length || !container) continue;
      let content;
      if (category === 'konyha') content = kitchenGallery(categoryImages, variants);
      else {
        content = document.createElement('div');
        content.className = 'gallery';
        categoryImages.forEach(reference => content.append(photoButton(reference, `${label} referencia`, {})));
      }
      const previous = container.querySelector('.reference-project-list, .gallery, .empty-reference');
      if (previous) previous.replaceWith(content);
      else container.append(content);
    }
  }

  async function load() {
    try {
      const [response, variants] = await Promise.all([
        fetch(`https://torczkyodukcvxwzutgf.supabase.co/functions/v1/list-reference-images?v=${Date.now()}`,
          { cache: 'no-store', headers: { accept: 'application/json' } }),
        fetch('/reference-gallery-assets.json').then(result => result.ok ? result.json() : {}).catch(() => ({}))
      ]);
      if (!response.ok) throw new Error('Public gallery is unavailable');
      const payload = await response.json();
      if (!Array.isArray(payload.images)) throw new Error('Unexpected public gallery response');
      render(payload.images, variants);
    } catch {
      const status = document.querySelector('#portfolio-featured .portfolio-status');
      const archive = document.getElementById('portfolio-archive');
      const message = 'A referenciafotók most nem tölthetők be. Kérjük, próbálja újra később.';
      if (status) status.textContent = message;
      if (archive) archive.textContent = message;
    }
  }

  const api = { groupKitchenImages, groupPortfolioArchive, imageSources, partitionPortfolioImages, render };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else {
    window.HEPAReferenceGallery = Object.freeze(api);
    load();
  }
})();
