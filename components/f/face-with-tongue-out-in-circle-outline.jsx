import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yy-pfwi4m.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="yy-pfwi4m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:face-with-tongue-out-in-circle-outline"} {...others} />);
}

export default Component;
