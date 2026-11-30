import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mid_8bc-i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mid_8bc-i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:dash-logo-filled"} {...others} />);
}

export default Component;
