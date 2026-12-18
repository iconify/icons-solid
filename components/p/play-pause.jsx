import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xkfyf0b-b.css';
import '../../css/f/fai1ntbnw.css';
import '../../css/x/xh6teq3mp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xkfyf0b-b"/><path class="fai1ntbnw"/><path class="xh6teq3mp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:play-pause"} {...others} />);
}

export default Component;
