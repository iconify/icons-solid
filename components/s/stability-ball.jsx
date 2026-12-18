import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3r_oi-4q.css';
import '../../css/b/bb2g69bfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="k3r_oi-4q"/><path class="bb2g69bfq"/><line x1="3" x2="21" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stability-ball"} {...others} />);
}

export default Component;
