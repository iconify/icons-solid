import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j8ion_r7n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j8ion_r7n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:blender-logo-filled"} {...others} />);
}

export default Component;
