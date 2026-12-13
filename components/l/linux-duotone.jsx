import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e9yd1xw1g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e9yd1xw1g primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:linux-duotone"} {...others} />);
}

export default Component;
