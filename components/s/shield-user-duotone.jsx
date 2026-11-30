import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ezzhmbj5r.css';
import '../../css/y/yfymg5b-i.css';
import '../../css/v/vwdu73b8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ezzhmbj5r"/><path class="ezzhmbj5r"/><path class="yfymg5b-i"/><path class="vwdu73b8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shield-user-duotone"} {...others} />);
}

export default Component;
