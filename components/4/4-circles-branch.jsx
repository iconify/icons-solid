import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gcj31bodk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gcj31bodk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:4-circles-branch"} {...others} />);
}

export default Component;
