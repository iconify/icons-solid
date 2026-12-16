import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/uyyl9tyoq.css';
import '../../css/y/yifxxdboj.css';
import '../../css/f/f5ejbd6vb.css';
import '../../css/t/tc_33k29k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="uyyl9tyoq"/><path class="wm-s yifxxdboj"/><path class="f5ejbd6vb wm-k"/><path class="tc_33k29k wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:phone-plus-sketch"} {...others} />);
}

export default Component;
