import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dhhuxjlau.css';
import '../../css/v/v6ua2k3mf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dhhuxjlau"/><path class="v6ua2k3mf"/><line x1="4.5" x2="17.5" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:electric-kettle"} {...others} />);
}

export default Component;
