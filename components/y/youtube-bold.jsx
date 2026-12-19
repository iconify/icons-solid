import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c4x5xxbni.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c4x5xxbni"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:youtube-bold"} {...others} />);
}

export default Component;
