import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q9kpupbqf.css';
import '../../css/r/rf3cxebrn.css';
import '../../css/m/mh_6sxb0g.css';
import '../../css/d/d_qlv_fpd.css';
import '../../css/t/tiwe7_bcb.css';
import '../../css/o/or1e0ib0s.css';
import '../../css/j/jp17gtbos.css';
import '../../css/h/hg2n5dbri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="q9kpupbqf"/><path class="rf3cxebrn"/><path class="mh_6sxb0g"/><path class="d_qlv_fpd"/><path class="tiwe7_bcb"/><path class="or1e0ib0s"/><path class="jp17gtbos"/><path class="hg2n5dbri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-3d-cube-bulk"} {...others} />);
}

export default Component;
