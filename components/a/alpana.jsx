import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/d/di_8zpbpv.css';
import '../../css/v/ve84vr1qp.css';
import '../../css/r/rrsgbwbtn.css';
import '../../css/w/wm14ydywr.css';
import '../../css/y/yf8m1fujd.css';
import '../../css/s/s50b66brq.css';
import '../../css/z/zibfklbpp.css';
import '../../css/l/lbwuiab9k.css';
import '../../css/s/st24ym2ak.css';
import '../../css/m/m_oakrsqb.css';
import '../../css/r/rp_sd16aj.css';
import '../../css/o/oav4dl7cv.css';
import '../../css/x/xwu1t4j6u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="di_8zpbpv wm-shadow"/><path class="ve84vr1qp wm-shadow"/><circle class="rrsgbwbtn wm-a"/><circle class="wm-a wm14ydywr"/><circle class="wm-a yf8m1fujd"/><circle class="s50b66brq wm-a"/><path class="wm-shadow zibfklbpp"/><path class="lbwuiab9k wm-k"/><circle class="st24ym2ak wm-k"/><circle class="m_oakrsqb wm-a"/><circle class="rp_sd16aj wm-a"/><circle class="oav4dl7cv wm-a"/><circle class="wm-a xwu1t4j6u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:alpana"} {...others} />);
}

export default Component;
