import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/z7-6j_6gh.css';
import '../../css/l/l39lfuh0p.css';
import '../../css/o/ow_f8_bjg.css';
import '../../css/m/m91hbu0sh.css';
import '../../css/b/b1_k7ybqu.css';
import '../../css/h/hj29fzolb.css';
import '../../css/h/hhi292beg.css';
import '../../css/z/z12nwlb8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="z7-6j_6gh"/><path class="l39lfuh0p"/><path class="ow_f8_bjg wm-shine"/><path class="m91hbu0sh wm-k"/><path class="b1_k7ybqu wm-a"/><path class="hj29fzolb"/><path class="hhi292beg"/><path class="wm-shine z12nwlb8b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bell-concierge"} {...others} />);
}

export default Component;
