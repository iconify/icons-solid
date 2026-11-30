import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a7rz9tbxz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a7rz9tbxz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:outline-logo"} {...others} />);
}

export default Component;
