import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e0huyc-tk.css';
import '../../css/n/ntqvebb7i.css';
import '../../css/f/fwhvacbsa.css';
import '../../css/x/xujl8v3nv.css';
import '../../css/o/ov0muyhqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="e0huyc-tk wm-shadow"/><path class="ntqvebb7i wm-shadow"/><path class="fwhvacbsa"/><path class="xujl8v3nv"/><path class="ov0muyhqq wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:server-crash"} {...others} />);
}

export default Component;
