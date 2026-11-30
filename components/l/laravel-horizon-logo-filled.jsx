import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x2-2_acpc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x2-2_acpc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:laravel-horizon-logo-filled"} {...others} />);
}

export default Component;
