import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c3c137awi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c3c137awi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:plug-connect-horiz"} {...others} />);
}

export default Component;
