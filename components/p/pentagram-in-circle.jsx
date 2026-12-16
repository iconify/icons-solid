import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rl4w37lpv.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="rl4w37lpv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:pentagram-in-circle"} {...others} />);
}

export default Component;
