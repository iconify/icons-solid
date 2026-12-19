import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/t8jtnxbbm.css';
import '../../css/n/ndauup_rh.css';
import '../../css/a/agenj5bbj.css';
import '../../css/g/gv97-u6oj.css';
import '../../css/m/mmcgkcb3v.css';
import '../../css/i/i62o7_bcb.css';
import '../../css/h/h2950oejj.css';
import '../../css/f/fzwdscbjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="t8jtnxbbm"/><path class="ndauup_rh"/><path class="agenj5bbj"/><path class="gv97-u6oj"/></g><path class="mmcgkcb3v"/><path class="i62o7_bcb"/><path class="h2950oejj"/><path class="fzwdscbjl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smart-home-duotone"} {...others} />);
}

export default Component;
