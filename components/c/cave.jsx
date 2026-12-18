import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1dt8mb0n.css';
import '../../css/o/o80sakbkh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q1dt8mb0n"/><path class="o80sakbkh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cave"} {...others} />);
}

export default Component;
