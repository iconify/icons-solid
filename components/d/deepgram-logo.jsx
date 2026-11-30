import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a2h_wg9xk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a2h_wg9xk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:deepgram-logo"} {...others} />);
}

export default Component;
