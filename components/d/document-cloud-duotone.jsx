import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v_bo0xuhi.css';
import '../../css/s/s_dqcfbkq.css';
import '../../css/f/f8gy95puc.css';
import '../../css/z/zvn-brz-h.css';
import '../../css/h/h0nv_g8vz.css';
import '../../css/e/ekdrvhbgb.css';
import '../../css/r/r4bf2lbrr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v_bo0xuhi"/><path class="s_dqcfbkq"/><path class="f8gy95puc"/></g><path class="zvn-brz-h"/><path class="h0nv_g8vz"/><path class="ekdrvhbgb"/><path class="r4bf2lbrr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-cloud-duotone"} {...others} />);
}

export default Component;
