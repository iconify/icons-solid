import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtqlqxbvg.css';
import '../../css/i/ir6s3xbhn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jtqlqxbvg"/><line x1="3.5" x2="14.5" y1="12" y2="12"/><path class="ir6s3xbhn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:log-in"} {...others} />);
}

export default Component;
