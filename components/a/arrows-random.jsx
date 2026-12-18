import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qav1qubev.css';
import '../../css/p/pp985cbrb.css';
import '../../css/m/m425lfb8q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4" x2="11" y1="11" y2="4"/><path class="qav1qubev"/><line x1="17.5" x2="17.5" y1="4" y2="13"/><path class="pp985cbrb"/><line x1="16" x2="4" y1="18" y2="18"/><path class="m425lfb8q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-random"} {...others} />);
}

export default Component;
