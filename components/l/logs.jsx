import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bzbwuccwf.css';
import '../../css/i/iw_neeynl.css';
import '../../css/e/e0lckfbjv.css';
import '../../css/m/mjtr7-b1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bzbwuccwf"/><path class="iw_neeynl"/><path class="e0lckfbjv"/><path class="mjtr7-b1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:logs"} {...others} />);
}

export default Component;
