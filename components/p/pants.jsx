import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ev6a6t3yx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ev6a6t3yx"/><line x1="6" x2="18" y1="6.75" y2="6.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pants"} {...others} />);
}

export default Component;
