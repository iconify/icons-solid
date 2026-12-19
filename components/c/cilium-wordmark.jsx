import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vv6wqsf-v.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="vv6wqsf-v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon-plain:cilium-wordmark"} {...others} />);
}

export default Component;
