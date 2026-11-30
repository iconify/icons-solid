import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rb32xuzoj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rb32xuzoj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:uikit-logo"} {...others} />);
}

export default Component;
