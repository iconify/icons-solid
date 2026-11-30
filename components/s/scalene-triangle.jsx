import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x7d-s03ey.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="x7d-s03ey"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:scalene-triangle"} {...others} />);
}

export default Component;
