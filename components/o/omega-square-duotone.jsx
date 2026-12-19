import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/clf_vznqh.css';
import '../../css/i/iho3v_bab.css';
import '../../css/u/ub1f--b6c.css';
import '../../css/t/t_avxbceh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="clf_vznqh"/><path class="iho3v_bab"/></g><path class="ub1f--b6c"/><path class="t_avxbceh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:omega-square-duotone"} {...others} />);
}

export default Component;
