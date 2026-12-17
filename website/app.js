// AERODOCK project site: architecture detail, media behaviour, language switching.
// Benchmark numbers are copied from benchmark/benchmark.json and, for the final
// version, benchmark/evidence/final/summary.json (20-case suite).
// All text comes from i18n.js; this file only builds it into the page.

const i18n = window.AERODOCK_I18N;
const t = i18n.t;
// Keep these two queries in sync with the matching media queries in styles.css.
const DESKTOP_NAV_QUERY = '(min-width: 1024px)';
const COMPACT_HERO_QUERY = '(max-width: 1023px), (max-aspect-ratio: 4/3)';

// ---- navigation bar turns solid after the hero
const nav = document.getElementById( 'nav' );
const hero = document.querySelector( '.hero' );
const onScroll = () => nav.classList.toggle( 'solid', window.scrollY >= hero.offsetHeight - nav.offsetHeight );
window.addEventListener( 'scroll', onScroll, { passive: true } );
onScroll();

// ---- mobile section menu
const menuToggle = document.getElementById( 'menu-toggle' );
const mobileMenu = document.getElementById( 'mobile-menu' );
const desktopNav = matchMedia( DESKTOP_NAV_QUERY );
const menuOpen = () => nav.classList.contains( 'menu-open' );
const menuLabel = () => {

	if ( menuToggle ) menuToggle.setAttribute( 'aria-label', t( menuOpen() ? 'nav.closeMenu' : 'nav.menu' ) );

};
const setMenu = ( open ) => {

	if ( ! menuToggle || ! mobileMenu ) return;
	nav.classList.toggle( 'menu-open', open );
	mobileMenu.hidden = ! open;
	menuToggle.setAttribute( 'aria-expanded', String( open ) );
	document.body.classList.toggle( 'mobile-menu-open', open );
	menuLabel();

};
if ( menuToggle && mobileMenu ) {

	menuToggle.addEventListener( 'click', () => setMenu( ! menuOpen() ) );
	mobileMenu.addEventListener( 'click', ( event ) => {

		if ( event.target.closest( 'a' ) ) setMenu( false );

	} );
	document.addEventListener( 'click', ( event ) => {

		if ( menuOpen() && ! nav.contains( event.target ) ) setMenu( false );

	} );
	document.addEventListener( 'keydown', ( event ) => {

		if ( event.key === 'Escape' && menuOpen() ) {

			setMenu( false );
			menuToggle.focus();

		}

	} );
	desktopNav.addEventListener( 'change', ( event ) => { if ( event.matches ) setMenu( false ); } );
	menuLabel();

}

// ---- hero video: poster for reduced motion or data saver, lighter copy on phones and portrait screens
const lightData = Boolean( navigator.connection?.saveData ) || matchMedia( '(prefers-reduced-data: reduce)' ).matches;
const heroVideo = document.querySelector( '.hero-media' );
if ( heroVideo ) {

	if ( matchMedia( '(prefers-reduced-motion: reduce)' ).matches || lightData ) {

		heroVideo.removeAttribute( 'autoplay' );

	} else {

		const compactHero = matchMedia( COMPACT_HERO_QUERY ).matches;
		const sources = [ compactHero && heroVideo.dataset.srcMobile, heroVideo.dataset.src, heroVideo.dataset.fallback ]
			.filter( ( source, index, list ) => source && list.indexOf( source ) === index );
		let sourceIndex = 0;
		heroVideo.onerror = () => {

			sourceIndex++;
			if ( sourceIndex < sources.length ) heroVideo.src = sources[ sourceIndex ];
			else heroVideo.onerror = null;

		};
		if ( sources.length ) heroVideo.src = sources[ 0 ];

	}

}

// ---- architecture diagram
const detail = document.getElementById( 'arch-detail' );
const nodes = Array.from( document.querySelectorAll( '.arch-svg .node, .arch-mobile .arch-step' ) );
let currentStage = 'see';
function stageTitle( key ) {

	const raw = t( `stage.${ key }.title` );
	const parts = raw.split( /\s*[—–]\s*/ );
	const verb = parts.shift() || raw;
	const phrase = parts.join( ' — ' );
	return `<h3 aria-label="${ raw }"><span class="stage-verb">${ verb }</span>${ phrase ? `<span class="stage-phrase">${ phrase }</span>` : '' }</h3>`;

}

function seeOut( labelKey, values ) {

	return `<div><dt>${ t( `stage.see.${ labelKey }` ) }</dt><dd>${ values.map( ( key ) => `<span>${ t( `stage.see.${ key }` ) }</span>` ).join( '' ) }</dd></div>`;

}

function seeHead( labelKey, count, copyKey, rows ) {

	return `<article class="see-head">
		<div class="see-head-top">
			<h4>${ t( `stage.see.${ labelKey }` ) }</h4>
			<p class="see-params"><b>${ count }</b>${ t( 'stage.see.params' ) }</p>
		</div>
		<p class="see-head-copy">${ t( `stage.see.${ copyKey }` ) }</p>
		<dl class="see-out">${ rows.map( ( [ label, values ] ) => seeOut( label, values ) ).join( '' ) }</dl>
	</article>`;

}

function seeStage() {

	return `<section class="stage stage-see">
		<header class="stage-head">
			<div class="stage-title"><p class="stage-kicker">${ t( 'stage.see.kicker' ) }</p>${ stageTitle( 'see' ) }</div>
		</header>
		<div class="see-body">
			<figure class="see-frame">
				<div class="see-view">
					<img src="assets/tidewater-boat.jpg" alt="${ t( 'stage.see.frameAlt' ) }" width="1280" height="720" loading="lazy" decoding="async">
					<svg class="see-overlay" viewBox="0 0 100 56.25" preserveAspectRatio="none" aria-hidden="true">
						<path class="see-boat-box" d="M25.78 36.2V35h2M52.06 35h2v1.2M54.06 45.2v1.2h-2M27.8 46.4h-2v-1.2" vector-effect="non-scaling-stroke"/>
						<rect class="see-pad-box" x="36.4" y="35.8" width="12.6" height="2.9" rx=".3" vector-effect="non-scaling-stroke"/>
						<path class="see-leader" d="M49.3 37.2H61.8" vector-effect="non-scaling-stroke"/>
						<circle class="see-dot" cx="49.3" cy="37.2" r=".45"/>
					</svg>
					<span class="see-tag see-tag-boat"><b>${ t( 'stage.see.boxBoat' ) }</b>${ t( 'stage.see.boxTarget' ) }</span>
					<span class="see-tag see-tag-pad">${ t( 'stage.see.mainOut1' ) }</span>
				</div>
			</figure>
			<div class="see-reports">
				${ seeHead( 'search', '~45K', 'searchCopy', [ [ 'output', [ 'searchOut1', 'searchOut2' ] ] ] ) }
				${ seeHead( 'main', '~1.55M', 'mainCopy', [ [ 'output', [ 'mainOut1', 'mainOut2', 'mainOut3' ] ], [ 'memory', [ 'mainOut4' ] ] ] ) }
			</div>
		</div>
	</section>`;

}

function showStage( key ) {

	currentStage = key;
	nodes.forEach( ( node ) => {

		const on = node.dataset.node === key;
		node.classList.toggle( 'on', on );
		if ( node.classList.contains( 'arch-step' ) ) node.setAttribute( 'aria-pressed', String( on ) );

	} );
	if ( key === 'see' ) {

		detail.innerHTML = seeStage();
		return;

	}
	const facts = [ 1, 2, 3 ].map( ( n ) => [ t( `stage.${ key }.f${ n }k` ), t( `stage.${ key }.f${ n }v` ) ] );
	detail.innerHTML = `<section class="stage stage-generic">
		<header class="stage-head">
			<div class="stage-title"><p class="stage-kicker">${ t( `stage.${ key }.kicker` ) }</p>${ stageTitle( key ) }</div>
			<p class="stage-summary">${ t( `stage.${ key }.text` ) }</p>
		</header>
		<dl class="stage-specs">${ facts.map( ( [ k, v ] ) => `<div><dt>${ k }</dt><dd>${ v }</dd></div>` ).join( '' ) }</dl>
	</section>`;

}

nodes.forEach( ( node ) => {

	node.addEventListener( 'click', () => showStage( node.dataset.node ) );
	if ( node.classList.contains( 'arch-step' ) ) return;
	node.addEventListener( 'keydown', ( event ) => {

		if ( event.key === 'Enter' || event.key === ' ' ) {

			event.preventDefault();
			showStage( node.dataset.node );

		}

	} );

} );
showStage( currentStage );

// ---- boat: outside / inside
const swapLabels = [];
document.querySelectorAll( '[data-swap]' ).forEach( ( box ) => {

	const button = box.querySelector( 'button' );
	const label = () => {

		button.textContent = box.classList.contains( 'inside' ) ? t( 'veh.boat.showOutside' ) : t( 'veh.boat.showInside' );

	};
	swapLabels.push( label );
	button.addEventListener( 'click', () => {

		const inside = box.classList.toggle( 'inside' );
		button.setAttribute( 'aria-pressed', String( inside ) );
		label();

	} );
	label();

} );

// ---- a new language: rebuild the generated text in place
i18n.onChange( () => {

	showStage( currentStage );
	swapLabels.forEach( ( label ) => label() );
	menuLabel();

} );

// ---- reveal on scroll, bars grow, clips play only while visible
const still = matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
document.querySelectorAll( '.band h2, .band .lead, .card, .story li, .phases li, .arch, .bar-row, .rates, .points li' ).forEach( ( el ) => el.classList.add( 'reveal' ) );
const seen = new IntersectionObserver( ( entries ) => {

	for ( const entry of entries ) {

		if ( ! entry.isIntersecting ) continue;
		entry.target.classList.add( 'in' );
		const fill = entry.target.querySelector?.( '.bar-fill' );
		if ( fill ) fill.style.width = fill.dataset.width + '%';
		seen.unobserve( entry.target );

	}

}, { threshold: 0.15 } );
document.querySelectorAll( '.reveal' ).forEach( ( el ) => seen.observe( el ) );

const clips = new IntersectionObserver( ( entries ) => {

	for ( const entry of entries ) {

		if ( entry.isIntersecting && ! still && ! lightData ) entry.target.play().catch( () => {} );
		else entry.target.pause();

	}

}, { threshold: 0.35 } );
document.querySelectorAll( 'video[data-autoplay]' ).forEach( ( video ) => clips.observe( video ) );



// ---- custom player: load the film once, then seek, 1-4x speed, fullscreen
// pages.dev answers Range requests with the whole file, so a blob is used;
// only then can the scrubber jump to any part of the film.
const player = document.querySelector( '[data-player]' );
if ( player ) {

	const video = player.querySelector( 'video' );
	const source = video.dataset.src;
	const seek = player.querySelector( '.player-seek' );
	const clockEl = player.querySelector( '.player-time' );
	const toggles = Array.from( player.querySelectorAll( '[data-player-play]' ) );
	const speeds = Array.from( player.querySelectorAll( '[data-speed]' ) );
	const fsButton = player.querySelector( '[data-player-fs]' );
	const loadingEl = player.querySelector( '[data-player-loading]' );
	const loadingText = player.querySelector( '[data-load-text]' );
	const spinner = player.querySelector( '.player-spinner' );
	const canHide = matchMedia( '(hover: hover) and (pointer: fine)' ).matches;
	let objectUrl = '', loading = null, attempt = 0, rate = 4, quietTimer = 0;
	video.muted = true;

	const clock = ( seconds ) => {

		if ( ! Number.isFinite( seconds ) || seconds < 0 ) return '0:00';
		const whole = Math.floor( seconds );
		return `${ Math.floor( whole / 60 ) }:${ String( whole % 60 ).padStart( 2, '0' ) }`;

	};

	const labels = () => {

		const playing = ! video.paused && ! video.ended;
		const full = document.fullscreenElement === player;
		toggles.forEach( ( button ) => button.setAttribute( 'aria-label', t( playing ? 'play.player.pause' : 'play.player.play' ) ) );
		fsButton.setAttribute( 'aria-label', t( full ? 'play.player.exitFullscreen' : 'play.player.fullscreen' ) );

	};

	const paint = () => {

		const duration = video.duration || 0;
		const progress = duration ? ( video.currentTime / duration ) * 100 : 0;
		seek.value = String( Math.round( progress * 10 ) );
		seek.style.setProperty( '--played', `${ progress }%` );
		clockEl.textContent = `${ clock( video.currentTime ) } / ${ clock( duration ) }`;
		player.classList.toggle( 'playing', ! video.paused && ! video.ended );
		labels();

	};

	const wake = () => {

		player.classList.remove( 'quiet' );
		clearTimeout( quietTimer );
		if ( canHide && ! video.paused && ! video.ended ) quietTimer = setTimeout( () => player.classList.add( 'quiet' ), 2600 );

	};

	const showLoading = ( on, text, failed = false ) => {

		player.classList.toggle( 'loading', on );
		loadingEl.hidden = ! on;
		loadingEl.classList.toggle( 'failed', failed );
		spinner.hidden = failed;
		if ( text ) loadingText.textContent = text;

	};

	const fetchPart = async ( url, tries = 2 ) => {

		try {

			const response = await fetch( url, { cache: 'force-cache' } );
			if ( ! response.ok ) throw new Error( `HTTP ${ response.status }` );
			return response;

		} catch ( error ) {

			if ( tries <= 1 ) throw error;
			await new Promise( ( resolve ) => setTimeout( resolve, 700 ) );
			return fetchPart( url, tries - 1 );

		}

	};

	const load = () => {

		if ( objectUrl ) return Promise.resolve();
		if ( loading ) return loading;
		const id = ++attempt;
		let lastPercent = -1;
		showLoading( true, t( 'play.player.loading' ) );
		loading = fetch( source, { cache: 'no-cache' } )
			.then( ( response ) => {

				if ( ! response.ok ) throw new Error( `HTTP ${ response.status }` );
				return response.json();

			} )
			.then( async ( manifest ) => {

				const parts = Array.isArray( manifest.parts ) ? manifest.parts : [];
				if ( ! parts.length ) throw new Error( 'No parts' );
				const total = Number( manifest.bytes ) || 0;
				const chunks = [];
				let received = 0;
				const showProgress = () => {

					if ( id !== attempt || ! total ) return;
					const percent = Math.min( 100, Math.round( received / total * 100 ) );
					if ( percent === lastPercent ) return;
					lastPercent = percent;
					loadingText.textContent = `${ t( 'play.player.loading' ) } ${ percent }%`;

				};
				for ( const url of parts ) {

					const response = await fetchPart( url );
					if ( ! response.body || ! response.body.getReader ) {

						const buffer = new Uint8Array( await response.arrayBuffer() );
						chunks.push( buffer );
						received += buffer.length;
						showProgress();
						continue;

					}
					const reader = response.body.getReader();
					for ( ;; ) {

						const { done, value } = await reader.read();
						if ( done ) break;
						chunks.push( value );
						received += value.length;
						showProgress();

					}

				}
				if ( total && received !== total ) throw new Error( 'Incomplete film' );
				return new Blob( chunks, { type: 'video/mp4' } );

			} )
			.then( ( blob ) => {

				objectUrl = URL.createObjectURL( blob );
				video.src = objectUrl;
				video.defaultPlaybackRate = rate;
				video.playbackRate = rate;
				video.load();
				return new Promise( ( resolve ) => {

					if ( video.readyState >= 1 ) resolve();
					else video.addEventListener( 'loadedmetadata', resolve, { once: true } );

				} );

			} )
			.then( () => {

				seek.disabled = false;
				showLoading( false );
				paint();

			} )
			.catch( () => {

				showLoading( true, t( 'play.player.error' ), true );
				setTimeout( () => { if ( id === attempt && ! objectUrl ) showLoading( false ); }, 5000 );

			} )
			.finally( () => { loading = null; } );
		return loading;

	};

	const start = () => {

		if ( ! objectUrl ) {

			load().then( () => {

				if ( ! objectUrl ) return;
				video.play().catch( () => {} );
				wake();

			} );
			return;

		}
		if ( video.ended ) video.currentTime = 0;
		if ( video.paused ) video.play().catch( () => {} );
		wake();

	};

	const toggle = () => {

		if ( ! objectUrl || video.paused || video.ended ) start();
		else video.pause();
		wake();

	};

	toggles.forEach( ( button ) => button.addEventListener( 'click', toggle ) );
	video.addEventListener( 'click', toggle );
	// "Watch the video" links jump to the film; start it as well. Delegation also
	// covers the links the computer check adds after the page has loaded.
	document.addEventListener( 'click', ( event ) => {

		if ( event.target.closest?.( 'a[href="#watch"]' ) ) start();

	} );

	seek.addEventListener( 'input', () => {

		if ( video.duration ) {

			const target = ( Number( seek.value ) / 1000 ) * video.duration;
			video.currentTime = target;
			clockEl.textContent = `${ clock( target ) } / ${ clock( video.duration ) }`;

		}
		seek.style.setProperty( '--played', `${ Number( seek.value ) / 10 }%` );
		wake();

	} );

	speeds.forEach( ( button ) => button.addEventListener( 'click', () => {

		rate = Number( button.dataset.speed );
		video.playbackRate = rate;
		speeds.forEach( ( other ) => other.setAttribute( 'aria-pressed', String( other === button ) ) );
		wake();

	} ) );

	fsButton.addEventListener( 'click', () => {

		if ( document.fullscreenElement === player ) document.exitFullscreen?.();
		else if ( player.requestFullscreen ) player.requestFullscreen().catch( () => {} );

	} );

	document.addEventListener( 'fullscreenchange', () => {

		player.classList.toggle( 'full', document.fullscreenElement === player );
		labels();

	} );

	video.addEventListener( 'loadedmetadata', paint );
	video.addEventListener( 'durationchange', paint );
	video.addEventListener( 'timeupdate', paint );
	video.addEventListener( 'seeked', paint );
	video.addEventListener( 'play', () => { paint(); wake(); } );
	video.addEventListener( 'pause', () => { paint(); player.classList.remove( 'quiet' ); } );
	video.addEventListener( 'ended', () => { paint(); player.classList.remove( 'quiet' ); } );
	player.addEventListener( 'pointermove', wake );
	player.addEventListener( 'focusin', () => { player.classList.remove( 'quiet' ); clearTimeout( quietTimer ); } );
	player.addEventListener( 'focusout', wake );
	i18n.onChange( labels );
	paint();

	// Download the film in the background only on wide desktop screens with a
	// mouse. Touch devices, Save-Data and reduced-data wait for the play button.
	const autoLoad = () => {

		if ( ! canHide || ! desktopNav.matches ) return;
		if ( lightData ) return;
		load();

	};
	const schedule = () => setTimeout( () => {

		if ( 'requestIdleCallback' in window ) requestIdleCallback( autoLoad, { timeout: 3000 } );
		else autoLoad();

	}, 600 );
	if ( document.readyState === 'complete' ) schedule();
	else window.addEventListener( 'load', schedule, { once: true } );

}
