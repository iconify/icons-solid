import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/eesjbl89v.css';
import '../../css/m/mtkxlnlck.css';
import '../../css/l/lvk83nb7b.css';
import '../../css/q/qmnfak5sl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="eesjbl89v wm-k"/><path class="mtkxlnlck wm-shadow"/><path class="lvk83nb7b wm-k"/><path class="qmnfak5sl wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bed-single-engrave"} {...others} />);
}

export default Component;
