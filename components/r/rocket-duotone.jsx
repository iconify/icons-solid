import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o59qh1b3j.css';
import '../../css/y/yp86rinqc.css';
import '../../css/m/m74n0xbyh.css';
import '../../css/s/s6z2ckbza.css';
import '../../css/l/l_1arp7-v.css';
import '../../css/m/m6vr_obiv.css';
import '../../css/p/pgmrtqb3w.css';
import '../../css/a/a-4u4l16u.css';
import '../../css/u/usxk02-gg.css';
import '../../css/y/yr-flnbpw.css';
import '../../css/r/rpuwpubap.css';
import '../../css/j/js_59fccg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o59qh1b3j"/><path class="yp86rinqc"/><path class="m74n0xbyh"/><path class="s6z2ckbza"/><path class="l_1arp7-v"/><path class="m6vr_obiv"/></g><path class="pgmrtqb3w"/><path class="a-4u4l16u"/><path class="usxk02-gg"/><path class="yr-flnbpw"/><path class="rpuwpubap"/><path class="js_59fccg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rocket-duotone"} {...others} />);
}

export default Component;
