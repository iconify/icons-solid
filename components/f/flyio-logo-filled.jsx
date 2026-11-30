import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uphn-vb9h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uphn-vb9h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:flyio-logo-filled"} {...others} />);
}

export default Component;
