import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sqfiisb1o.css';
import '../../css/l/lzq8mubvg.css';
import '../../css/u/uglr9r9wz.css';
import '../../css/m/mkj6ilazk.css';
import '../../css/g/g9wa9_brt.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="sqfiisb1o"/><path class="lzq8mubvg"/><path class="uglr9r9wz wm-shine"/><path class="mkj6ilazk wm-k"/><path class="g9wa9_brt wm-a"/><path class="w49ngccqq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:folder-lock"} {...others} />);
}

export default Component;
