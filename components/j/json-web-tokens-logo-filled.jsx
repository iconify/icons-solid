import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x2p7v4bet.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x2p7v4bet"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:json-web-tokens-logo-filled"} {...others} />);
}

export default Component;
