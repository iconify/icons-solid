import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/i309x2b5e.css';
import '../../css/r/rbk3ilb0m.css';
import '../../css/e/e4s1eiysm.css';
import '../../css/l/l2fpngjgy.css';
import '../../css/t/th9km1b0i.css';
import '../../css/t/t24cezmta.css';
import '../../css/m/m3qhw1_0x.css';
import '../../css/f/f5xks5f7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="i309x2b5e"/><path class="rbk3ilb0m"/><path class="e4s1eiysm wm-shine"/><path class="l2fpngjgy wm-k"/><path class="th9km1b0i wm-a"/><path class="t24cezmta"/><path class="m3qhw1_0x"/><path class="f5xks5f7r wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:folder-closed"} {...others} />);
}

export default Component;
