import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/p53ldjb5a.css';
import '../../css/m/mf9tvfbkd.css';
import '../../css/a/ay9036bmz.css';
import '../../css/a/av607wbae.css';
import '../../css/z/zt-bemslz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="p53ldjb5a wm-shadow"/><path class="mf9tvfbkd wm-shadow"/><path class="ay9036bmz"/><path class="av607wbae"/><path class="wm-s zt-bemslz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:alarm-clock-plus"} {...others} />);
}

export default Component;
