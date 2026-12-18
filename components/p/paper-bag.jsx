import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/osj2tib4y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="osj2tib4y"/><line x1="8" x2="8" y1="4" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paper-bag"} {...others} />);
}

export default Component;
