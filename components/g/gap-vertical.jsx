import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hm0k6vjes.css';
import '../../css/d/dmf-ucc8f.css';
import '../../css/q/q9dknlojm.css';
import '../../css/w/w1wsb1_gf.css';
import '../../css/x/xfszl-b1y.css';
import '../../css/v/vqo-flxqz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hm0k6vjes"/><path class="dmf-ucc8f"/><path class="q9dknlojm"/><path class="w1wsb1_gf"/><path class="xfszl-b1y"/><path class="vqo-flxqz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gap-vertical"} {...others} />);
}

export default Component;
