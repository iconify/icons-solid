import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p3zlmh_uf.css';
import '../../css/e/e8r26q0hf.css';
import '../../css/a/afgh9xb8p.css';
import '../../css/o/ohvo4vb2l.css';
import '../../css/e/ewsw74bkb.css';
import '../../css/k/khgu_v2st.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="p3zlmh_uf"/><path class="e8r26q0hf wm-k"/><path class="afgh9xb8p wm-s"/><path class="ohvo4vb2l wm-k"/><path class="ewsw74bkb wm-a"/><path class="khgu_v2st wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shopping-cart-x-sketch"} {...others} />);
}

export default Component;
