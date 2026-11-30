import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/e/eshev7bjf.css';
import '../../css/o/oky-lrnmq.css';
import '../../css/u/ugzve_8iv.css';
import '../../css/k/ki3kc5kri.css';
import '../../css/k/k3cbz8bac.css';
import '../../css/u/uaevf8bnn.css';
import '../../css/i/iotvv5u4i.css';
import '../../css/u/u6hf-cbkz.css';
import '../../css/e/e1lrvwbdu.css';
import '../../css/s/shoc8t_kc.css';
import '../../css/o/oc46s2qtf.css';
import '../../css/n/n73pbuwgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="eshev7bjf"/><path class="oky-lrnmq"/><path class="ugzve_8iv"/><path class="ki3kc5kri"/><path class="k3cbz8bac"/><path class="uaevf8bnn"/><path class="iotvv5u4i"/><path class="u6hf-cbkz"/><path class="e1lrvwbdu"/><path class="shoc8t_kc"/><path class="oc46s2qtf"/><path class="n73pbuwgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wifi-cog-duotone"} {...others} />);
}

export default Component;
