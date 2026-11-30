import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/os802-9ws.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="os802-9ws"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:burp-suite-logo-filled"} {...others} />);
}

export default Component;
