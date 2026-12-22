import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e028j4bym.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="e028j4bym"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:bluecat-networks-dark"} {...others} />);
}

export default Component;
