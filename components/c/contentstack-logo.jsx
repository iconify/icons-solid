import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zp7c07-9u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zp7c07-9u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:contentstack-logo"} {...others} />);
}

export default Component;
