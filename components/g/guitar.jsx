import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wgyb1hv4a.css';
import '../../css/n/nq9b9qy5k.css';
import '../../css/q/q7va99bjs.css';
import '../../css/s/ssytqxbpu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wgyb1hv4a"/><path class="nq9b9qy5k wm-shine"/><path class="q7va99bjs wm-k"/><path class="ssytqxbpu wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:guitar"} {...others} />);
}

export default Component;
