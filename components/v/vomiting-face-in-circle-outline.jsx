import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9o9fxtna.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="y9o9fxtna"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:vomiting-face-in-circle-outline"} {...others} />);
}

export default Component;
