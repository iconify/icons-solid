import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/wz0l1_bbs.css';
import '../../css/t/t1dxb3bru.css';
import '../../css/z/ztwkw5bdy.css';
import '../../css/i/itf855bdm.css';
import '../../css/x/xay_9pbdz.css';
import '../../css/n/nu1r98b3b.css';
import '../../css/l/l3on8abxa.css';
import '../../css/c/cr7q6n38w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="wz0l1_bbs"/><path class="t1dxb3bru"/><path class="ztwkw5bdy"/></g><path class="itf855bdm"/><path class="xay_9pbdz"/><path class="nu1r98b3b"/><path class="l3on8abxa"/><path class="cr7q6n38w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:color-swatch-duotone"} {...others} />);
}

export default Component;
