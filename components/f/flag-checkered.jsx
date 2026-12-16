import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/va1ngb_-k.css';
import '../../css/y/ythj-waqj.css';
import '../../css/n/nu5z7jobr.css';
import '../../css/l/l1q9i2bbv.css';
import '../../css/q/qsbhbrbsn.css';
import '../../css/r/rzs34-7-b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="va1ngb_-k wm-shadow"/><path class="wm-shadow ythj-waqj"/><path class="nu5z7jobr"/><path class="l1q9i2bbv"/><path class="qsbhbrbsn"/><path class="rzs34-7-b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:flag-checkered"} {...others} />);
}

export default Component;
