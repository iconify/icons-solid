import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x3mdpgq6j.css';
import '../../css/o/onkqwxb8l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x3mdpgq6j"/><path class="onkqwxb8l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vegan"} {...others} />);
}

export default Component;
