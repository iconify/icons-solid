import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bahel_bgz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="2.75" x2="10" y1="13" y2="13"/><path class="bahel_bgz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hedge-trimmer"} {...others} />);
}

export default Component;
