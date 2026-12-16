import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qrnd_t7ve.css';
import '../../css/w/wd41e1boo.css';
import '../../css/l/l00otmbzz.css';
import '../../css/u/ugvjzw1vi.css';
import '../../css/q/q--ezrwxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="qrnd_t7ve wm-deco"/><path class="wd41e1boo wm-deco"/><path class="l00otmbzz wm-deco"/><path class="ugvjzw1vi wm-k"/><path class="q--ezrwxt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shoe-blueprint"} {...others} />);
}

export default Component;
