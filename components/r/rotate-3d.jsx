import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jhzqrtkoz.css';
import '../../css/j/jjabdwb4o.css';
import '../../css/p/pj1gdwlux.css';
import '../../css/f/fa0dtp9-l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jhzqrtkoz"/><path class="jjabdwb4o"/><path class="pj1gdwlux"/><path class="fa0dtp9-l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rotate-3d"} {...others} />);
}

export default Component;
