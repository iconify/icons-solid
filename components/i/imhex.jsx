import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/ll-1r0ssg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ll-1r0ssg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:imhex"} {...others} />);
}

export default Component;
