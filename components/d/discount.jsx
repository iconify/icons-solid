import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vj95qwbgh.css';
import '../../css/q/q3vuh3bpq.css';
import '../../css/q/qz79a0bxq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vj95qwbgh"/><line x1="15" x2="9" y1="9" y2="15"/><circle class="q3vuh3bpq"/><circle class="qz79a0bxq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:discount"} {...others} />);
}

export default Component;
