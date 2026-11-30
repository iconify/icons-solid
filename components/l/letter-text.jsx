import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w-ntgnbvq.css';
import '../../css/n/nuz6-76is.css';
import '../../css/r/rkhcgsbdl.css';
import '../../css/w/wmpdqwbus.css';
import '../../css/w/wy0o7wb_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w-ntgnbvq"/><path class="nuz6-76is"/><path class="rkhcgsbdl"/><path class="wmpdqwbus"/><path class="wy0o7wb_a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:letter-text"} {...others} />);
}

export default Component;
