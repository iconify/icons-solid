import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbfjdpb6y.css';
import '../../css/p/p5oi7dbqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="tbfjdpb6y"/><path class="p5oi7dbqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wifi-adapter"} {...others} />);
}

export default Component;
