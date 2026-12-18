import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kxy0-7b0m.css';
import '../../css/q/q3qqv6bvv.css';
import '../../css/d/d4cxdznnr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="kxy0-7b0m"/><path class="q3qqv6bvv"/><line x1="20.5" x2="20.5" y1="3.5" y2="20.5"/><path class="d4cxdznnr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:deadline"} {...others} />);
}

export default Component;
