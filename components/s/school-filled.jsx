import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hnzshmbtp.css';
import '../../css/r/rrw2zx41p.css';
import '../../css/j/jdb5ubbdz.css';
import '../../css/b/btiit-xxw.css';
import '../../css/m/mo2kx2bvk.css';
import '../../css/w/wgu767bhi.css';
import '../../css/l/lv_96n7oj.css';
import '../../css/u/u2r4mg7ue.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGuyRDte5a" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hnzshmbtp"/></mask><g mask="url(#SVGuyRDte5a)"><path class="rrw2zx41p"/><path class="jdb5ubbdz"/><path class="btiit-xxw"/></g><path class="mo2kx2bvk"/><path class="wgu767bhi"/><path class="lv_96n7oj"/><path class="u2r4mg7ue"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:school-filled"} {...others} />);
}

export default Component;
