import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/efyu_he6z.css';
import '../../css/e/eh87sfbgf.css';
import '../../css/j/ji3e0jf0f.css';
import '../../css/v/vo7vwbblf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="efyu_he6z"/><path class="eh87sfbgf wm-a"/><path class="ji3e0jf0f wm-k"/><path class="vo7vwbblf wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ham-sketch"} {...others} />);
}

export default Component;
