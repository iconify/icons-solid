import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e_73d9bzx.css';
import '../../css/m/mewxv8bdy.css';
import '../../css/v/vdzn466ud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="e_73d9bzx wm-shadow"/><path class="mewxv8bdy wm-shadow"/><path class="vdzn466ud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:usb"} {...others} />);
}

export default Component;
