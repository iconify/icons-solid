import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/f4nt7abmp.css';
import '../../css/y/ywdwa_bfq.css';
import '../../css/t/t6n5ehbuu.css';
import '../../css/c/c4537f0yl.css';
import '../../css/m/moqwiabtr.css';
import '../../css/u/uc723obrb.css';
import '../../css/l/l-b1rbcnq.css';
import '../../css/u/up45x-b8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="f4nt7abmp"/><path class="ywdwa_bfq"/><path class="t6n5ehbuu wm-shine"/><path class="c4537f0yl wm-k"/><path class="moqwiabtr wm-a"/><path class="uc723obrb"/><path class="l-b1rbcnq"/><path class="up45x-b8y wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:trees"} {...others} />);
}

export default Component;
