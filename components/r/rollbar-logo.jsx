import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kou1c8quq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kou1c8quq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rollbar-logo"} {...others} />);
}

export default Component;
