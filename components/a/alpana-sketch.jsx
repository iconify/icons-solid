import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/iyb0o3t9c.css';
import '../../css/k/kqwrqn37g.css';
import '../../css/k/k_a2y7jsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="iyb0o3t9c wm-k"/><path class="kqwrqn37g wm-a"/><path class="k_a2y7jsz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:alpana-sketch"} {...others} />);
}

export default Component;
