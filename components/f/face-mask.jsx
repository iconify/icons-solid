import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/snacj4ekc.css';
import '../../css/i/im51ix9ig.css';
import '../../css/r/rdlr19b7p.css';
import '../../css/p/pqa8ifbmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="snacj4ekc wm-shadow"/><path class="im51ix9ig wm-shadow"/><path class="rdlr19b7p"/><path class="pqa8ifbmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:face-mask"} {...others} />);
}

export default Component;
