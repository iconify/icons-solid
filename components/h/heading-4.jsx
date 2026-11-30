import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f__nic5ty.css';
import '../../css/f/fui3tvtyr.css';
import '../../css/l/ln2xwbcsy.css';
import '../../css/w/w6105m-jv.css';
import '../../css/s/slv365_-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f__nic5ty"/><path class="fui3tvtyr"/><path class="ln2xwbcsy"/><path class="w6105m-jv"/><path class="slv365_-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:heading-4"} {...others} />);
}

export default Component;
