import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mtvjfji3i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mtvjfji3i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:vscodium-logo-filled"} {...others} />);
}

export default Component;
