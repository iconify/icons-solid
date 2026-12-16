import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mzck7hwnn.css';
import '../../css/r/rnlxe_b0i.css';
import '../../css/b/b9fflfb2p.css';
import '../../css/o/ozfagnb9y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="mzck7hwnn wm-shadow"/><path class="rnlxe_b0i wm-shadow"/><path class="b9fflfb2p"/><path class="ozfagnb9y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:megaphone"} {...others} />);
}

export default Component;
