import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mzq5kjdux.css';
import '../../css/o/otwu5comp.css';
import '../../css/v/vuyq2d-kp.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mzq5kjdux"/><path class="otwu5comp"/><path class="vuyq2d-kp"/><path class="ew6244cld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wifi-square-outline"} {...others} />);
}

export default Component;
