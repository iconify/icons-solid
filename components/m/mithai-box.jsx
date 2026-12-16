import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/x7r_uordb.css';
import '../../css/n/nrj9sybte.css';
import '../../css/y/yz8mttv2f.css';
import '../../css/b/bwk7hvy9w.css';
import '../../css/r/r7tkjorme.css';
import '../../css/h/hyp9b4b0u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow x7r_uordb"/><path class="nrj9sybte wm-shadow"/><path class="yz8mttv2f"/><path class="bwk7hvy9w"/><path class="r7tkjorme"/><path class="hyp9b4b0u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:mithai-box"} {...others} />);
}

export default Component;
