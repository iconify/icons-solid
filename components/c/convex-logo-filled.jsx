import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kow05o-3e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kow05o-3e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:convex-logo-filled"} {...others} />);
}

export default Component;
