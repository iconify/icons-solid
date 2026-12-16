import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p8wt7zb4n.css';
import '../../css/p/pxn542b0p.css';
import '../../css/u/uvd84uxqk.css';
import '../../css/b/b9_62_b3p.css';
import '../../css/s/simtmrbgu.css';
import '../../css/g/gp72v8b5o.css';
import '../../css/w/wuh5z691a.css';
import '../../css/n/nq_lcf-lx.css';
import '../../css/d/dtb40fbzd.css';
import '../../css/q/q3rt5d-zt.css';
import '../../css/w/wltbmc1qh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="p8wt7zb4n wm-shadow"/><path class="pxn542b0p wm-a"/><path class="uvd84uxqk wm-a"/><path class="b9_62_b3p wm-a"/><path class="simtmrbgu wm-a"/><path class="gp72v8b5o wm-shine"/><path class="wm-k wuh5z691a"/><path class="nq_lcf-lx wm-k"/><path class="dtb40fbzd wm-k"/><path class="q3rt5d-zt wm-k"/><path class="wltbmc1qh wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-coquette:a-arrow-down"} {...others} />);
}

export default Component;
