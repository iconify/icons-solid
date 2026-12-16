import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xb7hflbyw.css';
import '../../css/b/bbtgctiuk.css';
import '../../css/p/pacf7hbou.css';
import '../../css/v/v-2txqsfs.css';
import '../../css/q/qmnfak5sl.css';
import '../../css/f/f746i2kae.css';
import '../../css/l/lbic9gblo.css';
import '../../css/u/ur_4xib-g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="xb7hflbyw"/><path class="bbtgctiuk"/><path class="pacf7hbou wm-shine"/><path class="v-2txqsfs wm-k"/><path class="qmnfak5sl wm-a"/><path class="f746i2kae"/><path class="lbic9gblo"/><path class="ur_4xib-g wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bed-single"} {...others} />);
}

export default Component;
