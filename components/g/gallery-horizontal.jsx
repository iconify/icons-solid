import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/a/a0fr36bzz.css';
import '../../css/f/fksrdp39y.css';
import '../../css/c/ctgjhacml.css';
import '../../css/v/v2i5o-bod.css';
import '../../css/k/ksb1icciu.css';
import '../../css/c/cmlr10o1q.css';
import '../../css/g/gycoibbej.css';
import '../../css/z/zee_o1bra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGlWP7hEzQ" x1="9" x2="15" y1="3" y2="19" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGlWP7hEzQ)" class="a0fr36bzz wm-a"/><path fill="url(#SVGlWP7hEzQ)" class="fksrdp39y wm-a"/><path fill="url(#SVGlWP7hEzQ)" class="ctgjhacml wm-k"/><path class="v2i5o-bod wm-shine"/><path class="ksb1icciu wm-k"/><path class="cmlr10o1q wm-k"/><path class="gycoibbej wm-s"/><path class="wm-s zee_o1bra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:gallery-horizontal"} {...others} />);
}

export default Component;
