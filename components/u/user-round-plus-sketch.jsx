import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/dm3kwubce.css';
import '../../css/z/z7ppxbj5g.css';
import '../../css/d/dy7slebuk.css';
import '../../css/g/gzm8irbyo.css';
import '../../css/n/nlkyt1l9x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="dm3kwubce"/><path class="wm-k z7ppxbj5g"/><path class="dy7slebuk wm-s"/><path class="gzm8irbyo wm-k"/><path class="nlkyt1l9x wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:user-round-plus-sketch"} {...others} />);
}

export default Component;
