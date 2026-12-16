import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x90b0bb4x.css';
import '../../css/w/wftd9jbej.css';
import '../../css/i/ihxw8tboz.css';
import '../../css/k/kbaif6bat.css';
import '../../css/o/o9xhewbov.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="x90b0bb4x"/><path class="wftd9jbej wm-k"/><path class="ihxw8tboz wm-k"/><path class="kbaif6bat wm-a"/><path class="o9xhewbov wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:whale-sketch"} {...others} />);
}

export default Component;
