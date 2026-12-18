import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zdgim0qyg.css';
import '../../css/r/rupuk6bxu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="zdgim0qyg"/><line x1="7" x2="17" y1="5.75" y2="5.75"/><path class="rupuk6bxu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:razor"} {...others} />);
}

export default Component;
