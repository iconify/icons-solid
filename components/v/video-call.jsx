import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uzkjk6bth.css';
import '../../css/y/yzpq66bij.css';
import '../../css/e/eh-bcmbmm.css';
import '../../css/c/c64hjbcyr.css';
import '../../css/h/hegoi2bak.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="uzkjk6bth"/><path class="yzpq66bij"/><path class="eh-bcmbmm wm-shine"/><path class="c64hjbcyr wm-k"/><path class="hegoi2bak wm-a"/><path class="w49ngccqq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:video-call"} {...others} />);
}

export default Component;
