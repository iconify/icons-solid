import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j71fdf5ry.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j71fdf5ry"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:kubernetes-logo"} {...others} />);
}

export default Component;
