import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p3ab3ebri.css';
import '../../css/p/p93tbx-xu.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="p3ab3ebri"/><path class="p93tbx-xu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:lean4-wordmark"} {...others} />);
}

export default Component;
