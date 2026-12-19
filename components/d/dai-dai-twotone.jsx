import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/jxdznlbxv.css';
import '../../css/b/biyrhsbma.css';
import '../../css/s/s_dgsr2tq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="jxdznlbxv"/><path class="biyrhsbma"/><path class="s_dgsr2tq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dai-dai-twotone"} {...others} />);
}

export default Component;
