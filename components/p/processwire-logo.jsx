import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z8y31_p4n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z8y31_p4n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:processwire-logo"} {...others} />);
}

export default Component;
