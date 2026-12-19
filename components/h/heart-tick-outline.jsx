import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t--h-bckk.css';
import '../../css/x/xdctylwvb.css';
import '../../css/t/tge1j1j0f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t--h-bckk"/><path class="xdctylwvb"/><path class="tge1j1j0f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-tick-outline"} {...others} />);
}

export default Component;
