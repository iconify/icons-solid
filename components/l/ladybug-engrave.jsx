import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/wqgzq8blb.css';
import '../../css/c/cv2y5ubxy.css';
import '../../css/x/xepqi4brm.css';
import '../../css/x/x5s3xb9ga.css';
import '../../css/c/ck67o0bnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k wqgzq8blb"/><path class="cv2y5ubxy wm-a"/><path class="wm-shadow xepqi4brm"/><path class="wm-k x5s3xb9ga"/><path class="ck67o0bnj wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ladybug-engrave"} {...others} />);
}

export default Component;
