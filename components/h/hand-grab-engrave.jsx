import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hbp0v5dzq.css';
import '../../css/k/khlpadt8s.css';
import '../../css/y/yzbutbb_u.css';
import '../../css/t/tufdk9bcg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="hbp0v5dzq"/><path class="khlpadt8s wm-shadow"/><path class="yzbutbb_u"/><path class="tufdk9bcg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-grab-engrave"} {...others} />);
}

export default Component;
