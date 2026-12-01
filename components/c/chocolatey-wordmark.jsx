import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w3nyvacpe.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="w3nyvacpe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon-plain:chocolatey-wordmark"} {...others} />);
}

export default Component;
