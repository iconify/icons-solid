import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mfnvbxnjn.css';
import '../../css/h/hx7dd2h9s.css';
import '../../css/d/dpomrj67y.css';
import '../../css/y/y-4t7bbmf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="mfnvbxnjn"/><path class="hx7dd2h9s wm-shine"/><path class="dpomrj67y wm-k"/><path class="wm-a y-4t7bbmf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:settings"} {...others} />);
}

export default Component;
