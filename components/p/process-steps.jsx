import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0eio4h4d.css';
import '../../css/n/n7_2fibtm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o0eio4h4d"/><path class="n7_2fibtm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:process-steps"} {...others} />);
}

export default Component;
