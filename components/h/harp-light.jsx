import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-7a8w65v.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="z-7a8w65v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:harp-light"} {...others} />);
}

export default Component;
