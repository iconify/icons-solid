import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ouk7u2z-b.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/w/wlk7cymyb.css';
import '../../css/y/yh3pvrblm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ouk7u2z-b"/><path class="jftc9fpkx"/><path class="wlk7cymyb"/><path class="jftc9fpkx"/><path class="yh3pvrblm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:group-duotone"} {...others} />);
}

export default Component;
