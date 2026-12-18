import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dh17gvbhp.css';
import '../../css/m/mrn31ub0w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dh17gvbhp"/><line x1="7" x2="17" y1="15.5" y2="15.5"/><path class="mrn31ub0w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:soundbar"} {...others} />);
}

export default Component;
