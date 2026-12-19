import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/k_p-q-bxo.css';
import '../../css/p/p2n6ndbrw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="k_p-q-bxo"/><path class="p2n6ndbrw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dash-dash-twotone"} {...others} />);
}

export default Component;
