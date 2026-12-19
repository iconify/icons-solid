import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/b/b2wl3_bpx.css';
import '../../css/e/ecfxdabpf.css';
import '../../css/d/dxt2qrblk.css';
import '../../css/i/ims1nubvl.css';
import '../../css/x/x3016myum.css';
import '../../css/b/bo2nugbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="b2wl3_bpx"/><path class="ecfxdabpf"/><path class="dxt2qrblk"/><path class="ims1nubvl"/><path class="x3016myum"/><path class="bo2nugbvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-remove-broken"} {...others} />);
}

export default Component;
