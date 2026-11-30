import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/scegrt-yg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="scegrt-yg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:coding-ninjas-logo-filled"} {...others} />);
}

export default Component;
