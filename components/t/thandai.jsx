import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/oo0yw-t5l.css';
import '../../css/k/k07q36fcj.css';
import '../../css/v/vw49q1b7r.css';
import '../../css/p/pakyf3bms.css';
import '../../css/q/q47qmccju.css';
import '../../css/t/tb6sqm75a.css';
import '../../css/i/i6qlh-axw.css';
import '../../css/l/l_w5_gbrn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="oo0yw-t5l"/><path class="k07q36fcj"/><path class="vw49q1b7r wm-shine"/><path class="pakyf3bms wm-k"/><path class="q47qmccju wm-a"/><path class="tb6sqm75a"/><path class="i6qlh-axw"/><path class="l_w5_gbrn wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:thandai"} {...others} />);
}

export default Component;
