import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9lnuw1-z.css';
import '../../css/r/rgmhvcgex.css';
import '../../css/y/yq-7lp9ju.css';
import '../../css/f/fuxc2mbxr.css';
import '../../css/q/qyoonsvec.css';
import '../../css/o/obmwthb2f.css';
import '../../css/m/ml8m6l7cr.css';
import '../../css/l/le2jppbvq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p9lnuw1-z"/><path class="rgmhvcgex"/><path class="yq-7lp9ju"/><path class="fuxc2mbxr"/><path class="qyoonsvec"/><path class="obmwthb2f"/><path class="ml8m6l7cr"/><path class="le2jppbvq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calculator-twotone"} {...others} />);
}

export default Component;
