import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wue9mrvuf.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="wue9mrvuf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:vomiting-face-in-circle"} {...others} />);
}

export default Component;
