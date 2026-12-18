import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hh5zv9bsp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="20" x2="4" y1="20" y2="4"/><path class="hh5zv9bsp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-long-up-left"} {...others} />);
}

export default Component;
