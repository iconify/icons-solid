import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o_j7-3bxt.css';
import '../../css/k/kyxuswb_q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="o_j7-3bxt"/><path class="kyxuswb_q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ai-credits"} {...others} />);
}

export default Component;
