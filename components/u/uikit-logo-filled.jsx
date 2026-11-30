import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xfg8jzb3q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xfg8jzb3q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:uikit-logo-filled"} {...others} />);
}

export default Component;
