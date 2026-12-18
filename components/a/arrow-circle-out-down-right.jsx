import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sxzyc6b6r.css';
import '../../css/r/rsecp4vvk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sxzyc6b6r"/><line x1="10.5" x2="20" y1="10.5" y2="20"/><path class="rsecp4vvk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-circle-out-down-right"} {...others} />);
}

export default Component;
