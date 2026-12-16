import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p_hqy8b-a.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="p_hqy8b-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:smiling-face-with-eyeglasses-in-circle"} {...others} />);
}

export default Component;
