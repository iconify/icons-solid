import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/gmcsg8bic.css';
import '../../css/v/vdpoa9bxz.css';
import '../../css/b/bw9a_ac0d.css';
import '../../css/q/qa4vcrb4i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="gmcsg8bic wm-shadow"/><path class="vdpoa9bxz"/><path class="bw9a_ac0d"/><path class="qa4vcrb4i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:vacuum"} {...others} />);
}

export default Component;
