import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ubincdc-p.css';
import '../../css/d/dp2xiabgr.css';
import '../../css/f/fycp7t42d.css';
import '../../css/n/n-s6jxbjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ubincdc-p"/><path class="dp2xiabgr"/><path class="fycp7t42d"/><path class="n-s6jxbjk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pound-sterling-duotone"} {...others} />);
}

export default Component;
