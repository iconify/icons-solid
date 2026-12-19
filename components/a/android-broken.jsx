import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/od49rebiw.css';
import '../../css/p/povu-5nyb.css';
import '../../css/l/lzx-6_l6b.css';
import '../../css/d/d3hk6wbkf.css';
import '../../css/i/i4roxcbff.css';
import '../../css/x/x0x8nsi_e.css';
import '../../css/z/zxgp6nvtv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="od49rebiw"/><path class="povu-5nyb"/><path class="lzx-6_l6b"/><path class="d3hk6wbkf"/><path class="i4roxcbff"/><path class="x0x8nsi_e"/><path class="zxgp6nvtv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:android-broken"} {...others} />);
}

export default Component;
