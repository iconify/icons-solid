import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o8qrcmbna.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o8qrcmbna"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scissor-video-audio-image-bold"} {...others} />);
}

export default Component;
