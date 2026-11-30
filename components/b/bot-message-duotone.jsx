import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dzsotfbjq.css';
import '../../css/x/xx8-ldwik.css';
import '../../css/g/ggmp-yh4k.css';
import '../../css/h/hm0k6vjes.css';
import '../../css/w/w1wsb1_gf.css';
import '../../css/w/wqvh58bvw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dzsotfbjq"/><path class="xx8-ldwik"/><path class="ggmp-yh4k"/><path class="hm0k6vjes"/><path class="w1wsb1_gf"/><path class="dzsotfbjq"/><path class="wqvh58bvw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bot-message-duotone"} {...others} />);
}

export default Component;
