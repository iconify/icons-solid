import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zgmkc7bjn.css';
import '../../css/y/yx_tvvbhz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zgmkc7bjn"/><path class="yx_tvvbhz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:beta"} {...others} />);
}

export default Component;
