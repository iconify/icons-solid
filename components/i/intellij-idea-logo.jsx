import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mxyl3ucyr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mxyl3ucyr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:intellij-idea-logo"} {...others} />);
}

export default Component;
