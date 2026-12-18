import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/ppdsb8yqe.css';
import '../../css/m/mhkrvpb0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ppdsb8yqe"/><path class="mhkrvpb0d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sleep-timer"} {...others} />);
}

export default Component;
