import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/otmz5_bds.css';
import '../../css/k/kbt14zb4f.css';
import '../../css/m/mivel__yn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="otmz5_bds"/><path class="kbt14zb4f"/><path class="mivel__yn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fishing-rod"} {...others} />);
}

export default Component;
