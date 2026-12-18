import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uy1t4fbtg.css';
import '../../css/u/u43sb5bsn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uy1t4fbtg"/><path class="u43sb5bsn"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:location-pin-off"} {...others} />);
}

export default Component;
