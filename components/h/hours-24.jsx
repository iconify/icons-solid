import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6zfc1b6p.css';
import '../../css/j/j1gl6ra_n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v6zfc1b6p"/><path class="j1gl6ra_n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hours-24"} {...others} />);
}

export default Component;
