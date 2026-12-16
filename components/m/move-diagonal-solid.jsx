import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ryap_34sg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ryap_34sg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:move-diagonal-solid"} {...others} />);
}

export default Component;
