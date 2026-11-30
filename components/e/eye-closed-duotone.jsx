import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u3ebjz45j.css';
import '../../css/b/bk05aobmn.css';
import '../../css/t/tpe5x0pbd.css';
import '../../css/u/uqkysbcwm.css';
import '../../css/n/nkm8z9b7v.css';
import '../../css/n/nts4s5l5t.css';
import '../../css/k/klwgbhd9b.css';
import '../../css/z/zryiiz-7b.css';
import '../../css/l/lyta_w31h.css';
import '../../css/m/m9o-uac_o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u3ebjz45j"/><path class="bk05aobmn"/><path class="tpe5x0pbd"/><path class="uqkysbcwm"/><path class="nkm8z9b7v"/><path class="nts4s5l5t"/><path class="klwgbhd9b"/><path class="zryiiz-7b"/><path class="lyta_w31h"/><path class="m9o-uac_o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:eye-closed-duotone"} {...others} />);
}

export default Component;
