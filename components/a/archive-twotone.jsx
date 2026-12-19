import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vuh9-g83d.css';
import '../../css/q/qwo_2ccds.css';
import '../../css/m/mn1iivbdk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vuh9-g83d"/><path class="qwo_2ccds"/><path class="mn1iivbdk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-twotone"} {...others} />);
}

export default Component;
