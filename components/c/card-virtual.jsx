import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ksu3j_03s.css';
import '../../css/y/yvfhaebug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ksu3j_03s"/><line x1="2.5" x2="19.5" y1="8" y2="8"/><path class="yvfhaebug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:card-virtual"} {...others} />);
}

export default Component;
