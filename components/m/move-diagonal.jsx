import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vf59yndvs.css';
import '../../css/q/qkqz0mb_h.css';
import '../../css/a/aucfbjbvu.css';
import '../../css/s/sjxhxkbdx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="vf59yndvs wm-shadow"/><path class="qkqz0mb_h wm-shadow"/><path class="aucfbjbvu"/><path class="sjxhxkbdx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:move-diagonal"} {...others} />);
}

export default Component;
