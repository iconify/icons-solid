import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zhm6n4tgp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zhm6n4tgp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:audio-waveform"} {...others} />);
}

export default Component;
