import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qiy6cs5ry.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="qiy6cs5ry"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:squat-rock-with-centered-text"} {...others} />);
}

export default Component;
