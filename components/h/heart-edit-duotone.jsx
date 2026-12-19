import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fji7q0bid.css';
import '../../css/o/ovhw6fb-p.css';
import '../../css/v/vn9ay3b_g.css';
import '../../css/b/bgg_eib7b.css';
import '../../css/q/qmdizsbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fji7q0bid"/><path class="ovhw6fb-p"/></g><path class="vn9ay3b_g"/><path class="bgg_eib7b"/><path class="qmdizsbgq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-edit-duotone"} {...others} />);
}

export default Component;
