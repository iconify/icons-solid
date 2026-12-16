import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kmhy8jb0g.css';
import '../../css/q/qy6sn621w.css';
import '../../css/x/x7sqqbcqa.css';
import '../../css/u/uz8m-fbvk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kmhy8jb0g wm-k"/><path class="qy6sn621w wm-k"/><path class="wm-k x7sqqbcqa"/><path class="uz8m-fbvk wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:choco-strawberry"} {...others} />);
}

export default Component;
