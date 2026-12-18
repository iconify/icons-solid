import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebpr96rdy.css';
import '../../css/q/qy61aob5q.css';
import '../../css/u/uphg70bzb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ebpr96rdy"/><circle class="qy61aob5q"/><line x1="15.75" x2="14.5" y1="12" y2="10.75"/><path class="uphg70bzb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:audio-interface"} {...others} />);
}

export default Component;
