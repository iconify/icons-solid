import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p0rdd0mwa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p0rdd0mwa"/><line x1="12" x2="12" y1="16.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fork-road"} {...others} />);
}

export default Component;
