import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zonoj0bzf.css';
import '../../css/l/lahu57stw.css';
import '../../css/n/naabeacou.css';
import '../../css/y/yakrxtbud.css';
import '../../css/n/n_vp0qbvp.css';
import '../../css/j/jnv51cbxe.css';
import '../../css/m/m-nze9bnf.css';
import '../../css/e/e050cpbhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wm-k zonoj0bzf"/><path class="lahu57stw wm-shine"/><path class="naabeacou wm-a"/><path class="wm-a wm-shine yakrxtbud"/><path class="n_vp0qbvp wm-a"/><path class="jnv51cbxe wm-a"/><path class="m-nze9bnf wm-a"/><path class="e050cpbhb wm-a wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:egg-fried"} {...others} />);
}

export default Component;
