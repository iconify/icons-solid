import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vkn1cabpu.css';
import '../../css/k/k4-wqvb9d.css';
import '../../css/p/pf1ju31_j.css';
import '../../css/j/j7s-kab-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vkn1cabpu"/><path class="k4-wqvb9d"/><path class="pf1ju31_j"/><path class="j7s-kab-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-filter-twotone"} {...others} />);
}

export default Component;
