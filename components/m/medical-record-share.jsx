import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ngdmzgb0l.css';
import '../../css/l/l8ndombhn.css';
import '../../css/p/p2hp8fn8m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ngdmzgb0l"/><rect class="l8ndombhn"/><path class="p2hp8fn8m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:medical-record-share"} {...others} />);
}

export default Component;
