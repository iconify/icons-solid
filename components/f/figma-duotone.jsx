import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/ru-3jvluy.css';
import '../../css/l/lvqylbckv.css';
import '../../css/v/vi8b0_bok.css';
import '../../css/y/yz4sctbyz.css';
import '../../css/t/tbbq2qbjc.css';
import '../../css/m/mw5r6pc2t.css';
import '../../css/h/hgbmclb9f.css';
import '../../css/t/tebah-bkx.css';
import '../../css/l/lwx7gw4-a.css';
import '../../css/g/gy1d69bpn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ru-3jvluy"/><path class="lvqylbckv"/><path class="vi8b0_bok"/><path class="yz4sctbyz"/><path class="tbbq2qbjc"/></g><path class="mw5r6pc2t"/><path class="hgbmclb9f"/><path class="tebah-bkx"/><path class="lwx7gw4-a"/><path class="gy1d69bpn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:figma-duotone"} {...others} />);
}

export default Component;
