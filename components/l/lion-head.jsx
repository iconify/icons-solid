import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gw8yfs7mw.css';
import '../../css/d/d5x4ykbaq.css';
import '../../css/y/yhnvhqi3f.css';
import '../../css/q/qt3213ugy.css';
import '../../css/d/d9509-kxn.css';
import '../../css/d/du0i95bhu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="gw8yfs7mw wm-shadow"/><path class="d5x4ykbaq wm-shadow"/><path class="yhnvhqi3f"/><path class="qt3213ugy"/><path class="d9509-kxn"/><path class="du0i95bhu wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:lion-head"} {...others} />);
}

export default Component;
