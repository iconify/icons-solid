import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/voetdcbum.css';
import '../../css/j/j6yya0dps.css';
import '../../css/u/uypms9b8g.css';
import '../../css/w/wcf2ve5ih.css';
import '../../css/i/iii4vc1rw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="voetdcbum"/><path class="j6yya0dps"/><path class="uypms9b8g"/><path class="wcf2ve5ih"/><path class="iii4vc1rw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:mail-plus"} {...others} />);
}

export default Component;
