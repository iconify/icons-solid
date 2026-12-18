import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tfvu1gbxu.css';
import '../../css/z/zw8c3kkna.css';
import '../../css/z/zp9b_ecay.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tfvu1gbxu"/><path class="zw8c3kkna"/><rect class="zp9b_ecay"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:barn"} {...others} />);
}

export default Component;
