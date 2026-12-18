import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/co2vpip_p.css';
import '../../css/w/wc0oopb1y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="co2vpip_p"/><path class="wc0oopb1y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:undo"} {...others} />);
}

export default Component;
