import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/is50_kbwq.css';
import '../../css/k/kvhja1_-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="is50_kbwq"/><path class="kvhja1_-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:crystal-ball"} {...others} />);
}

export default Component;
