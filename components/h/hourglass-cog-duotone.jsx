import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/e/eshev7bjf.css';
import '../../css/o/oky-lrnmq.css';
import '../../css/u/ugzve_8iv.css';
import '../../css/k/ki3kc5kri.css';
import '../../css/s/s688o_c4g.css';
import '../../css/k/k3cbz8bac.css';
import '../../css/u/uaevf8bnn.css';
import '../../css/u/u6hf-cbkz.css';
import '../../css/e/e1lrvwbdu.css';
import '../../css/b/b8if50b9e.css';
import '../../css/r/ra3chl2vc.css';
import '../../css/b/b2kz-54-v.css';
import '../../css/n/n73pbuwgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="eshev7bjf"/><path class="oky-lrnmq"/><path class="ugzve_8iv"/><path class="ki3kc5kri"/><path class="s688o_c4g"/><path class="k3cbz8bac"/><path class="uaevf8bnn"/><path class="u6hf-cbkz"/><path class="e1lrvwbdu"/><path class="b8if50b9e"/><path class="ra3chl2vc"/><path class="b2kz-54-v"/><path class="n73pbuwgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hourglass-cog-duotone"} {...others} />);
}

export default Component;
