import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fxlsa4wmb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fxlsa4wmb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-video-pencil-simple"} {...others} />);
}

export default Component;
