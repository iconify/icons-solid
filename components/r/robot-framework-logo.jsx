import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nm-4j4v3j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nm-4j4v3j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:robot-framework-logo"} {...others} />);
}

export default Component;
