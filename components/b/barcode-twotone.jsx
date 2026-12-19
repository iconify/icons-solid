import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/t/tjdqwvrsu.css';
import '../../css/q/qejvysbai.css';
import '../../css/i/isl3nkq6a.css';
import '../../css/u/u6sc8nb9u.css';
import '../../css/t/ttjhr31uz.css';
import '../../css/v/vp9yekb_k.css';
import '../../css/n/ni55c2bvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="a_3o88bxn"/><path class="tjdqwvrsu"/><path class="qejvysbai"/><path class="isl3nkq6a"/><path class="u6sc8nb9u"/><path class="ttjhr31uz"/><path class="vp9yekb_k"/><path class="ni55c2bvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:barcode-twotone"} {...others} />);
}

export default Component;
