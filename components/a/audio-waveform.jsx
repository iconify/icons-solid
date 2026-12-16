import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/ydxk0xbnk.css';
import '../../css/t/t713i9b9b.css';
import '../../css/o/oz6-7obsv.css';
import '../../css/f/fm6rnqb2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow ydxk0xbnk"/><path class="t713i9b9b wm-shadow"/><path class="oz6-7obsv"/><path class="fm6rnqb2m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:audio-waveform"} {...others} />);
}

export default Component;
