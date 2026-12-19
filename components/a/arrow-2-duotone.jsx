import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dl3ard_ew.css';
import '../../css/e/ezvsahj0r.css';
import '../../css/t/tbjcf7byo.css';
import '../../css/w/wcovryb3e.css';
import '../../css/r/rbevymkqc.css';
import '../../css/d/di0u2k0pr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dl3ard_ew"/><path class="ezvsahj0r"/></g><path class="tbjcf7byo"/><path class="wcovryb3e"/><path class="rbevymkqc"/><path class="di0u2k0pr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-2-duotone"} {...others} />);
}

export default Component;
