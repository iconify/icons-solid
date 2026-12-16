import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/g/g2kbqnuya.css';
import '../../css/n/nge5cfbll.css';
import '../../css/b/b0v5cf8qu.css';
import '../../css/s/sfryzzoev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="g2kbqnuya wm-deco"/><path class="nge5cfbll wm-deco"/><path class="b0v5cf8qu wm-k"/><path class="sfryzzoev wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:wallet-minimal-blueprint"} {...others} />);
}

export default Component;
