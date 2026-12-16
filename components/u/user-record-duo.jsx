import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipfndn9xl.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pa8yh859y.css';
import '../../css/d/dwnkyxbif.css';
import '../../css/i/i0k_qebez.css';
import '../../css/p/p5wrtcb1s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ipfndn9xl secondary"/><g class="dt0cm9dhy primary"><path class="pa8yh859y"/><path class="dwnkyxbif"/><path class="i0k_qebez"/><path class="p5wrtcb1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:user-record-duo"} {...others} />);
}

export default Component;
