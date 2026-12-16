import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fdxuutbbt.css';
import '../../css/x/xho6rip8o.css';
import '../../css/i/iql0ebcff.css';
import '../../css/g/g3q_0t0zt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fdxuutbbt"/><path class="wm-shine xho6rip8o"/><path class="iql0ebcff wm-k"/><path class="g3q_0t0zt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:door-open"} {...others} />);
}

export default Component;
