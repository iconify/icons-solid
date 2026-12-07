import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ykx43sb4v.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="ykx43sb4v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:signboard-outline-with-centered-text"} {...others} />);
}

export default Component;
