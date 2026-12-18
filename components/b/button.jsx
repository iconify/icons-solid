import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-u1ikbnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="w-u1ikbnw"/><line x1="8" x2="16" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:button"} {...others} />);
}

export default Component;
