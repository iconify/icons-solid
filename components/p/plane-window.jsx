import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/exg2k4cvw.css';
import '../../css/l/lwl8uqaob.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="exg2k4cvw"/><path class="lwl8uqaob"/><line x1="8" x2="16" y1="10.5" y2="10.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:plane-window"} {...others} />);
}

export default Component;
