import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tc_4wufxh.css';
import '../../css/z/zqqjo_b2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tc_4wufxh"/><path class="zqqjo_b2a"/><line x1="9.5" x2="14.5" y1="11.25" y2="11.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:backpack"} {...others} />);
}

export default Component;
