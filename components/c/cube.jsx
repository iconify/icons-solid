import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hdyk4ns_s.css';
import '../../css/v/v_d71zczl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hdyk4ns_s"/><path class="v_d71zczl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cube"} {...others} />);
}

export default Component;
