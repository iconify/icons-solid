import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d6pmkhbnf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="18" x2="6" y1="6" y2="18"/><path class="d6pmkhbnf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-down-left"} {...others} />);
}

export default Component;
