import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/o/ocft1-bog.css';
import '../../css/f/fzoc4qb8u.css';
import '../../css/a/azqvr84oo.css';
import '../../css/r/r_hj8m7-d.css';
import '../../css/x/xlwnp8bws.css';
import '../../css/u/ul0edib4s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGMaeUQXFX" x1="9.01" x2="15.01" y1="4" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGMaeUQXFX)" class="ocft1-bog"/><path class="fzoc4qb8u wm-shine"/><path class="azqvr84oo wm-shine"/><path class="r_hj8m7-d wm-shine"/><path class="wm-shine xlwnp8bws"/><path class="ul0edib4s wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:folder-key"} {...others} />);
}

export default Component;
