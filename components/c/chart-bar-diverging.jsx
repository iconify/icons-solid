import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_1t9hbsm.css';
import '../../css/a/asr2s27ji.css';
import '../../css/t/tpqxt6bzi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="12" x2="12" y1="3" y2="21"/><rect class="l_1t9hbsm"/><rect class="asr2s27ji"/><rect class="tpqxt6bzi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-bar-diverging"} {...others} />);
}

export default Component;
