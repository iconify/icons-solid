import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p14-5s0ke.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p14-5s0ke"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:docker-logo-filled"} {...others} />);
}

export default Component;
