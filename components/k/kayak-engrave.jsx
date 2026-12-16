import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jht11ibcf.css';
import '../../css/x/xlx_jpb4s.css';
import '../../css/c/clxt4kbmm.css';
import '../../css/s/s46v0rc6b.css';
import '../../css/m/mcd7eccrc.css';
import '../../css/b/bk81tsrnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="jht11ibcf wm-k"/><path class="wm-a xlx_jpb4s"/><path class="clxt4kbmm wm-shadow"/><path class="s46v0rc6b wm-k"/><path class="mcd7eccrc wm-a"/><path class="bk81tsrnd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:kayak-engrave"} {...others} />);
}

export default Component;
