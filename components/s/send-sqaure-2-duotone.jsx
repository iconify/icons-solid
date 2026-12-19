import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lxk54beek.css';
import '../../css/s/sc413xb2r.css';
import '../../css/m/m76oyylwm.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/c/cslhthxyl.css';
import '../../css/q/q-p3z5b4m.css';
import '../../css/k/kzuaz1x-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lxk54beek"/><path class="sc413xb2r"/><path class="m76oyylwm"/></g><path class="g7faa2bnd"/><path class="cslhthxyl"/><path class="q-p3z5b4m"/><path class="kzuaz1x-m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-sqaure-2-duotone"} {...others} />);
}

export default Component;
