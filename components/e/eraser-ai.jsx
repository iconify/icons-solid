import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hd2k09bzs.css';
import '../../css/o/oldcmcbyr.css';
import '../../css/a/ab6vqkbtp.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hd2k09bzs"/><path class="oldcmcbyr"/><path class="ab6vqkbtp"/><path class="jpu8wybpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:eraser-ai"} {...others} />);
}

export default Component;
