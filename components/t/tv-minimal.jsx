import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n4o1hxaiq.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/x/xi7366brd.css';
import '../../css/v/vf7d6ibnd.css';
import '../../css/i/ida__gbzd.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n8dgw0brk.css';
import '../../css/e/ebiz6qdfk.css';
import '../../css/f/f17xkhy9q.css';
import '../../css/g/gcs1hnptw.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVGqqQ5EcuW" class="n4o1hxaiq"/></defs><g class="t_2lkqbxb"><path class="wm-shadow xi7366brd"/><path class="vf7d6ibnd"/><path class="ida__gbzd"/><use href="#SVGqqQ5EcuW" class="d2kvgvbvc"/><path class="n8dgw0brk"/><use href="#SVGqqQ5EcuW" class="d2kvgvbvc"/><path class="ebiz6qdfk"/><path class="f17xkhy9q"/><path class="gcs1hnptw wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:tv-minimal"} {...others} />);
}

export default Component;
