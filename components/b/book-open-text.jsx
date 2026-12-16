import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/iohu3hbkp.css';
import '../../css/z/zzy_1qa3g.css';
import '../../css/h/h0ra7xbop.css';
import '../../css/s/s379n19ap.css';
import '../../css/y/ydhqbutbk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="iohu3hbkp wm-shadow"/><path class="wm-shadow zzy_1qa3g"/><path class="h0ra7xbop"/><path class="s379n19ap"/><path class="ydhqbutbk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:book-open-text"} {...others} />);
}

export default Component;
