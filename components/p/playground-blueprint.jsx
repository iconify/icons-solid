import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/e938_3bum.css';
import '../../css/z/z1twcfc1j.css';
import '../../css/v/vos5ycisj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="e938_3bum wm-deco"/><path class="wm-deco z1twcfc1j"/><path class="vos5ycisj wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:playground-blueprint"} {...others} />);
}

export default Component;
