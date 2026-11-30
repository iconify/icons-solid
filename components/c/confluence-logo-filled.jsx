import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f3frl8bqk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f3frl8bqk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:confluence-logo-filled"} {...others} />);
}

export default Component;
