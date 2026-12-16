import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/wz3nmjd3w.css';
import '../../css/x/x_g19wr0v.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/f/fdgf-lmvn.css';
import '../../css/q/qk31hgi4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco wz3nmjd3w"/><path class="wm-deco x_g19wr0v"/><path class="o7-ag87sb wm-deco"/><path class="fdgf-lmvn wm-k"/><path class="qk31hgi4u wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cow-blueprint"} {...others} />);
}

export default Component;
