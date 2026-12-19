import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/euo3pohbh.css';
import '../../css/e/eyswzsbqi.css';
import '../../css/b/bvs_k9oeo.css';
import '../../css/j/jffl2ac_s.css';
import '../../css/g/ggi9-5t5r.css';
import '../../css/m/mims_oben.css';
import '../../css/q/qhoa7j8-g.css';
import '../../css/p/p8mjuzb6v.css';
import '../../css/f/f2_zj8tgx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="euo3pohbh"/><path class="eyswzsbqi"/><path class="bvs_k9oeo"/><path class="jffl2ac_s"/><path class="ggi9-5t5r"/><path class="mims_oben"/><path class="qhoa7j8-g"/><path class="p8mjuzb6v"/><path class="f2_zj8tgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:global-bulk"} {...others} />);
}

export default Component;
