import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qd41ahbws.css';
import '../../css/v/vwovzbbdk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qd41ahbws"/><line x1="7.5" x2="16.5" y1="7" y2="7"/><line x1="7.5" x2="16.5" y1="11.75" y2="11.75"/><path class="vwovzbbdk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:parking-sensor"} {...others} />);
}

export default Component;
