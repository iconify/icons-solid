import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/ypfkf1v_x.css';
import '../../css/t/trht72bzi.css';
import '../../css/g/gjkue2btq.css';
import '../../css/w/wkqr8-b-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ypfkf1v_x"/><path class="trht72bzi"/><path class="gjkue2btq"/><path class="wkqr8-b-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shopping-cart-outline"} {...others} />);
}

export default Component;
