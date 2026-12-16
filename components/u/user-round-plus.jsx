import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jpxjo3buk.css';
import '../../css/o/os8ooj_su.css';
import '../../css/i/isdq3ll-w.css';
import '../../css/o/ol60j4fmr.css';
import '../../css/f/f86q_5yiw.css';
import '../../css/o/o7x3s-bwz.css';
import '../../css/k/kuh4_dsbw.css';
import '../../css/f/f4a8h2b4y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jpxjo3buk"/><path class="os8ooj_su"/><path class="isdq3ll-w wm-shine"/><path class="ol60j4fmr wm-k"/><path class="f86q_5yiw wm-s"/><path class="o7x3s-bwz"/><path class="kuh4_dsbw"/><path class="f4a8h2b4y wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:user-round-plus"} {...others} />);
}

export default Component;
