import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kpux_hbdl.css';
import '../../css/d/d90j_v_qj.css';
import '../../css/f/fmc8yisjk.css';
import '../../css/b/b8trq1biv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kpux_hbdl"/><path class="d90j_v_qj"/></g><path class="fmc8yisjk"/><path class="b8trq1biv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:civic-cvc-duotone"} {...others} />);
}

export default Component;
