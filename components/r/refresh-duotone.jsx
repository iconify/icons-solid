import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vbs30mbob.css';
import '../../css/g/g0vhqbc9v.css';
import '../../css/w/wzxz80t2b.css';
import '../../css/h/ha5kh_bzp.css';
import '../../css/e/er3j0lk0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vbs30mbob"/><path class="g0vhqbc9v"/><path class="wzxz80t2b"/></g><path class="ha5kh_bzp"/><path class="er3j0lk0d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-duotone"} {...others} />);
}

export default Component;
