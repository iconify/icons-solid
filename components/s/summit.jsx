import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_6mshb_j.css';
import '../../css/j/jeopx0gxr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u_6mshb_j"/><line x1="10.5" x2="10.5" y1="9.5" y2="3"/><path class="jeopx0gxr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:summit"} {...others} />);
}

export default Component;
