import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/f35oy_83f.css';
import '../../css/f/f4z9utbkj.css';
import '../../css/z/ze0j0g76u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="f35oy_83f"/><path class="f4z9utbkj wm-k"/><path class="wm-a ze0j0g76u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:square-play-sketch"} {...others} />);
}

export default Component;
