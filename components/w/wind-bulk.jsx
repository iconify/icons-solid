import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hmq7x9bdo.css';
import '../../css/h/h4bl_mblv.css';
import '../../css/v/vy-ngabkc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hmq7x9bdo"/><path class="h4bl_mblv"/><path class="vy-ngabkc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wind-bulk"} {...others} />);
}

export default Component;
