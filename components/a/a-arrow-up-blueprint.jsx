import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/h1-1gx7xm.css';
import '../../css/o/od8-c_bml.css';
import '../../css/q/ql6jtmb0f.css';
import '../../css/w/waf0xmbbm.css';
import '../../css/d/d0t4qbbfc.css';
import '../../css/u/uv3yeeb4d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="h1-1gx7xm wm-deco"/><path class="od8-c_bml wm-deco"/><path class="ql6jtmb0f wm-k"/><path class="waf0xmbbm wm-a"/><path class="d0t4qbbfc wm-k"/><path class="uv3yeeb4d wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:a-arrow-up-blueprint"} {...others} />);
}

export default Component;
