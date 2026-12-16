import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/h7usn-90a.css';
import '../../css/s/s4s-amnqt.css';
import '../../css/v/ve2t21b4f.css';
import '../../css/y/ywqlv1vhu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="h7usn-90a wm-shadow"/><path class="s4s-amnqt wm-shadow"/><path class="ve2t21b4f"/><path class="ywqlv1vhu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:folder-output"} {...others} />);
}

export default Component;
