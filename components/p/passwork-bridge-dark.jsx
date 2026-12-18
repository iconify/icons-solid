import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h9r6qybdi.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="h9r6qybdi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:passwork-bridge-dark"} {...others} />);
}

export default Component;
