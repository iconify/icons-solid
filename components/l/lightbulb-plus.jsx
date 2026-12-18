import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d5zsv4dup.css';
import '../../css/n/n6os4qgeu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d5zsv4dup"/><path class="n6os4qgeu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lightbulb-plus"} {...others} />);
}

export default Component;
