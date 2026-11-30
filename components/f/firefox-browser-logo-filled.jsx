import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ifj0i-lcy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ifj0i-lcy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:firefox-browser-logo-filled"} {...others} />);
}

export default Component;
