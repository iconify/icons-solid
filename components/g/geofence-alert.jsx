import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwzlq91rt.css';
import '../../css/j/jhgk0ib4y.css';
import '../../css/p/p7e3-qx4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dwzlq91rt"/><circle class="jhgk0ib4y"/><path class="p7e3-qx4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:geofence-alert"} {...others} />);
}

export default Component;
