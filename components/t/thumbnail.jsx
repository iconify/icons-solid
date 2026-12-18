import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/ji76vwbno.css';
import '../../css/m/mw-s0gs7h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ji76vwbno"/><path class="mw-s0gs7h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:thumbnail"} {...others} />);
}

export default Component;
