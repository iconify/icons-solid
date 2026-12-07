import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yk396wbsy.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="yk396wbsy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:dogeared-paper-outline-atop-paper-outline"} {...others} />);
}

export default Component;
