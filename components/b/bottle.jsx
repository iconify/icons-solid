import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qzcof_e9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qzcof_e9z"/><line x1="8" x2="16" y1="16" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bottle"} {...others} />);
}

export default Component;
