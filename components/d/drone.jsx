import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eb8kgfbhk.css';
import '../../css/b/bf652dtjv.css';
import '../../css/o/oasfvubtn.css';
import '../../css/w/w1pny2azu.css';
import '../../css/c/cl6wxh-0p.css';
import '../../css/v/v31hyp3un.css';
import '../../css/d/do3xkwoay.css';
import '../../css/m/m6jwlhbga.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="eb8kgfbhk wm-shadow"/><path class="bf652dtjv"/><path class="oasfvubtn"/><path class="w1pny2azu wm-a"/><path class="cl6wxh-0p"/><path class="v31hyp3un wm-shine"/><path class="do3xkwoay"/><path class="m6jwlhbga wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:drone"} {...others} />);
}

export default Component;
