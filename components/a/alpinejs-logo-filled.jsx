import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rjbv9x1dk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rjbv9x1dk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:alpinejs-logo-filled"} {...others} />);
}

export default Component;
