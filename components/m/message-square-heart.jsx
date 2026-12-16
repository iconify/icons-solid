import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sunby5bap.css';
import '../../css/w/wllvi-bnb.css';
import '../../css/p/pelkdcb-e.css';
import '../../css/v/vj4ni1bta.css';
import '../../css/n/ndosinb1w.css';
import '../../css/j/jelexzuac.css';
import '../../css/w/wqxr__b3r.css';
import '../../css/r/ro9w21bru.css';
import '../../css/t/ty-amy46i.css';
import '../../css/t/tipqcobjv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sunby5bap wm-shadow"/><path class="wllvi-bnb wm-k"/><path class="pelkdcb-e wm-k"/><path class="vj4ni1bta wm-k"/><path class="ndosinb1w wm-k"/><path class="jelexzuac wm-k"/><path class="wm-shine wqxr__b3r"/><path class="ro9w21bru wm-k"/><path class="ty-amy46i wm-k"/><path class="tipqcobjv wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:message-square-heart"} {...others} />);
}

export default Component;
