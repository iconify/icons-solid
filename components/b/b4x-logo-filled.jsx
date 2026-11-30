import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h8c52yb6l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h8c52yb6l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:b4x-logo-filled"} {...others} />);
}

export default Component;
