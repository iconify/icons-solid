import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x05_cim6h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x05_cim6h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:inertia-logo-filled"} {...others} />);
}

export default Component;
