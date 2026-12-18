import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u8lwpe52c.css';
import '../../css/o/o0vbl7beb.css';
import '../../css/w/w2y3l21tj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u8lwpe52c"/><circle class="o0vbl7beb"/><path class="w2y3l21tj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bird"} {...others} />);
}

export default Component;
