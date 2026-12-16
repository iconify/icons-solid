import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z_j065gly.css';
import '../../css/p/ps7rv3bvq.css';
import '../../css/k/kcvpgwprt.css';
import '../../css/z/z8htngbrq.css';
import '../../css/z/z4z-o7b_v.css';
import '../../css/s/s7luvjb4y.css';
import '../../css/w/wuh5z691a.css';
import '../../css/n/nq_lcf-lx.css';
import '../../css/d/dtb40fbzd.css';
import '../../css/q/q3rt5d-zt.css';
import '../../css/w/wltbmc1qh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-shadow z_j065gly"/><path class="ps7rv3bvq wm-a"/><path class="kcvpgwprt wm-a"/><path class="wm-a z8htngbrq"/><path class="wm-a z4z-o7b_v"/><path class="s7luvjb4y wm-shine"/><path class="wm-k wuh5z691a"/><path class="nq_lcf-lx wm-k"/><path class="dtb40fbzd wm-k"/><path class="q3rt5d-zt wm-k"/><path class="wltbmc1qh wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-coquette:a-arrow-up"} {...others} />);
}

export default Component;
