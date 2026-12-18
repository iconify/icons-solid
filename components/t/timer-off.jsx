import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_akl_bco.css';
import '../../css/o/o3xpd1qcp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h_akl_bco"/><path class="o3xpd1qcp"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:timer-off"} {...others} />);
}

export default Component;
