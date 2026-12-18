import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/huj8kmboh.css';
import '../../css/d/dmnwifb8v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="huj8kmboh"/><path class="dmnwifb8v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ottoman"} {...others} />);
}

export default Component;
