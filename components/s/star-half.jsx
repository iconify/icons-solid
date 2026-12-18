import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tdsvzyyvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tdsvzyyvl"/><line x1="12" x2="12" y1="3.35" y2="17.2"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:star-half"} {...others} />);
}

export default Component;
