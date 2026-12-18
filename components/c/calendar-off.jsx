import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mjgcz69gd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mjgcz69gd"/><line x1="16" x2="16" y1="3" y2="7"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:calendar-off"} {...others} />);
}

export default Component;
