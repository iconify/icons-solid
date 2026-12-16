import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/i5m84hxjt.css';
import '../../css/k/kvkdcf4vh.css';
import '../../css/e/e6dkrfboq.css';
import '../../css/c/ciqux-b6b.css';
import '../../css/r/r9suhibqj.css';
import '../../css/i/i-o-smkfs.css';
import '../../css/k/kf_jjjcrw.css';
import '../../css/d/dv3mrybxk.css';
import '../../css/h/hapdacbva.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="i5m84hxjt wm-shadow"/><path class="kvkdcf4vh wm-s"/><path class="e6dkrfboq wm-shadow"/><path class="ciqux-b6b"/><path class="r9suhibqj"/><path class="i-o-smkfs"/><path class="kf_jjjcrw wm-s"/><path class="dv3mrybxk wm-s"/><path class="hapdacbva wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:monitor-speaker"} {...others} />);
}

export default Component;
