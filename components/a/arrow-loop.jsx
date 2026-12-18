import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bmtrkwb6c.css';
import '../../css/c/czv4o1zet.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bmtrkwb6c"/><path class="czv4o1zet"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-loop"} {...others} />);
}

export default Component;
