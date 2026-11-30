import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e1-c_fbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e1-c_fbjc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:obs-studio-logo"} {...others} />);
}

export default Component;
