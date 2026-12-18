import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgs9sobns.css';
import '../../css/e/e05j7tbnm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hgs9sobns"/><path class="e05j7tbnm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gauge-dollar"} {...others} />);
}

export default Component;
