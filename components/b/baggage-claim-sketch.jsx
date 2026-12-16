import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/u_f57ld8u.css';
import '../../css/y/y51ycf7ke.css';
import '../../css/h/hwioptbpx.css';
import '../../css/j/jdpe5mb2x.css';
import '../../css/b/b54q35byb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="u_f57ld8u"/><path class="wm-k y51ycf7ke"/><path class="hwioptbpx wm-a"/><path class="jdpe5mb2x wm-k"/><path class="b54q35byb wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:baggage-claim-sketch"} {...others} />);
}

export default Component;
