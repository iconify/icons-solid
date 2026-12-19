import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/va3ex0bri.css';
import '../../css/b/bjktlbbdu.css';
import '../../css/p/p1e-r2bza.css';
import '../../css/d/dx-hyr0ty.css';
import '../../css/x/xuex1vbkd.css';
import '../../css/l/lr36ribky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="va3ex0bri"/><path class="bjktlbbdu"/><path class="p1e-r2bza"/></g><path class="dx-hyr0ty"/><path class="xuex1vbkd"/><path class="lr36ribky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-item-duotone"} {...others} />);
}

export default Component;
