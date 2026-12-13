import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dae7x2ufe.css';
import '../../css/v/vi_4l5bfi.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="dae7x2ufe"/><path class="vi_4l5bfi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:cubase-wordmark"} {...others} />);
}

export default Component;
