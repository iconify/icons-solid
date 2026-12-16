import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/h9cb_y5wz.css';
import '../../css/t/turk_cbji.css';
import '../../css/b/bjjpnkg2y.css';
import '../../css/u/ut4mu4bys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="h9cb_y5wz wm-shadow"/><path class="turk_cbji wm-shadow"/><path class="bjjpnkg2y"/><path class="ut4mu4bys"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:peach"} {...others} />);
}

export default Component;
