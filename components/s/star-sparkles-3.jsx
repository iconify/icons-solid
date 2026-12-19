import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i5q4aqugf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i5q4aqugf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:star-sparkles-3"} {...others} />);
}

export default Component;
