import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j58_jzs4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j58_jzs4h"/><line x1="3.5" x2="13" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:highlighter"} {...others} />);
}

export default Component;
