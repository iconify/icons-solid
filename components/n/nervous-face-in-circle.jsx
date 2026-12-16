import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eeyw70bnt.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="eeyw70bnt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:nervous-face-in-circle"} {...others} />);
}

export default Component;
