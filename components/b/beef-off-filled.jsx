import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/t_bm_9bei.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/w/w6j6-eb0w.css';
import '../../css/g/g33t-3xfg.css';
import '../../css/d/d7_zg5lyr.css';
import '../../css/v/ve-nttbcz.css';
import '../../css/j/js2txnbia.css';
import '../../css/r/r2c0cymud.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/d/dhnq8h3ot.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGLOrFfc0c" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="t_bm_9bei"/><path class="uo2gp_b6b"/></mask><mask id="SVG4Bq9lcGh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w6j6-eb0w"/></mask><g mask="url(#SVGLOrFfc0c)"><path class="g33t-3xfg"/></g><g mask="url(#SVG4Bq9lcGh)"><path class="d7_zg5lyr"/></g><path class="ve-nttbcz"/><path class="js2txnbia"/><path class="r2c0cymud"/><g mask="url(#SVG4Bq9lcGh)"><path class="sxs-rfblv"/></g><path class="dhnq8h3ot"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:beef-off-filled"} {...others} />);
}

export default Component;
