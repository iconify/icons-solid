import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i180uo2ry.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i180uo2ry"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:reka-ui-logo"} {...others} />);
}

export default Component;
