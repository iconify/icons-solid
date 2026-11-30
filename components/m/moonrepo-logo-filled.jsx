import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cq1ipwbwc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cq1ipwbwc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:moonrepo-logo-filled"} {...others} />);
}

export default Component;
