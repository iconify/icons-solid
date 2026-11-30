import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ot95tlbks.css';
import '../../css/g/gfssr3b_o.css';
import '../../css/t/t93fbpbdj.css';
import '../../css/a/apxgi6b_n.css';
import '../../css/w/w6105m-jv.css';
import '../../css/s/slv365_-o.css';
import '../../css/f/f__nic5ty.css';
import '../../css/u/u7l8lrbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ot95tlbks"/><path class="gfssr3b_o"/><path class="t93fbpbdj"/><path class="apxgi6b_n"/><path class="w6105m-jv"/><path class="slv365_-o"/><path class="f__nic5ty"/><path class="u7l8lrbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:heading-2-duotone"} {...others} />);
}

export default Component;
