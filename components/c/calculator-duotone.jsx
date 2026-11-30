import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aehrlhbbr.css';
import '../../css/l/l7bpxnb_c.css';
import '../../css/h/hr-p2bh-l.css';
import '../../css/g/g-kxtub0i.css';
import '../../css/e/ey9z_0g1s.css';
import '../../css/d/d53vdpb9w.css';
import '../../css/o/oci_ykbyh.css';
import '../../css/j/jzujznm1w.css';
import '../../css/d/d_zw_fy9l.css';
import '../../css/x/xgvn9epcx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="aehrlhbbr"/><path class="aehrlhbbr"/><path class="l7bpxnb_c"/><path class="hr-p2bh-l"/><path class="g-kxtub0i"/><path class="ey9z_0g1s"/><path class="d53vdpb9w"/><path class="oci_ykbyh"/><path class="jzujznm1w"/><path class="d_zw_fy9l"/><path class="xgvn9epcx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calculator-duotone"} {...others} />);
}

export default Component;
