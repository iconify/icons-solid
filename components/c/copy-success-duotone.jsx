import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/q5ung9bzg.css';
import '../../css/g/g3lbebcvs.css';
import '../../css/a/a_1kfzbdo.css';
import '../../css/x/xnhep4_ct.css';
import '../../css/v/vvhppabco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="q5ung9bzg"/><path class="g3lbebcvs"/></g><path class="a_1kfzbdo"/><path class="xnhep4_ct"/><path class="vvhppabco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:copy-success-duotone"} {...others} />);
}

export default Component;
