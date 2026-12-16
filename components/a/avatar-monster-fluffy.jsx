import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l-aae0bcg.css';
import '../../css/t/taj439b0z.css';
import '../../css/b/b2j-kwb2y.css';
import '../../css/c/cuinkoawf.css';
import '../../css/q/qlaymwb8w.css';
import '../../css/b/bl-6bab_f.css';
import '../../css/j/jrvsye3bt.css';
import '../../css/z/zxeo58bha.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="l-aae0bcg"/><path class="taj439b0z wm-shine"/><path class="b2j-kwb2y wm-k"/><path class="cuinkoawf"/><path class="qlaymwb8w wm-a"/><path class="bl-6bab_f wm-shine"/><path class="jrvsye3bt"/><path class="zxeo58bha"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-monster-fluffy"} {...others} />);
}

export default Component;
