import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/ddx28hbbj.css';
import '../../css/u/uorc4bcwc.css';
import '../../css/o/ojg3gq_ii.css';
import '../../css/z/zb_52pb-p.css';
import '../../css/k/knj6ri2at.css';
import '../../css/t/tjrlecc7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ddx28hbbj"/><path class="uorc4bcwc"/><path class="ojg3gq_ii"/></g><path class="zb_52pb-p"/><path class="knj6ri2at"/><path class="tjrlecc7j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-vertical-2-duotone"} {...others} />);
}

export default Component;
