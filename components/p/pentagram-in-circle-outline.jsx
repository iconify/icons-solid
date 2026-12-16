import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ktng84buq.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="ktng84buq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:pentagram-in-circle-outline"} {...others} />);
}

export default Component;
