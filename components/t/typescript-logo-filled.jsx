import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e6n274bxf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e6n274bxf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:typescript-logo-filled"} {...others} />);
}

export default Component;
