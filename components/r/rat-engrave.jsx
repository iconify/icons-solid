import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nvznhrbup.css';
import '../../css/d/dgubouvby.css';
import '../../css/r/r624idboy.css';
import '../../css/t/temlpym5d.css';
import '../../css/d/d0dcecbsg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="nvznhrbup wm-k"/><path class="dgubouvby wm-a"/><path class="r624idboy wm-shadow"/><path class="temlpym5d wm-k"/><path class="d0dcecbsg wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rat-engrave"} {...others} />);
}

export default Component;
