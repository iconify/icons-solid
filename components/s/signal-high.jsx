import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zwzzyab3c.css';
import '../../css/b/bc9y20byl.css';
import '../../css/p/p4w9xabzc.css';
import '../../css/k/ki0n9xumn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-deco zwzzyab3c"/><path class="bc9y20byl wm-k"/><path class="p4w9xabzc wm-k"/><path class="ki0n9xumn wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:signal-high"} {...others} />);
}

export default Component;
