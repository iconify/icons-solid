import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rth7w3b1s.css';
import '../../css/o/om4ip0b0n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rth7w3b1s wm-k"/><path class="om4ip0b0n wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:chili"} {...others} />);
}

export default Component;
