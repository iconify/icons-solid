import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ib1igmbhk.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ib1igmbhk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:snapchat-bold"} {...others} />);
}

export default Component;
