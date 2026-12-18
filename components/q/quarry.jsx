import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p-2m6cclx.css';
import '../../css/a/awj8z3cry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p-2m6cclx"/><line x1="21.25" x2="16.65" y1="11" y2="6.4"/><path class="awj8z3cry"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:quarry"} {...others} />);
}

export default Component;
