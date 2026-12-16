import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cttirnckw.css';
import '../../css/g/gmh9nibeg.css';
import '../../css/e/e9cclccxl.css';
import '../../css/s/sahnepblt.css';
import '../../css/g/gak_websu.css';
import '../../css/w/whyayokfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="cttirnckw wm-shadow"/><path class="gmh9nibeg wm-shadow"/><path class="e9cclccxl"/><path class="sahnepblt"/><path class="gak_websu"/><path class="whyayokfr wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:copy-plus"} {...others} />);
}

export default Component;
