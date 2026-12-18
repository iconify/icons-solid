import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fo9b43bsy.css';
import '../../css/x/xr85-pb8l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fo9b43bsy"/><line x1="16.25" x2="19.75" y1="8" y2="8"/><rect class="xr85-pb8l"/><line x1="12" x2="12" y1="15.75" y2="17.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:courier"} {...others} />);
}

export default Component;
