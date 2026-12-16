import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/y/ys7iuvb8h.css';
import '../../css/y/yg0053bat.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/i/i8u17sbvj.css';
import '../../css/q/qsxpgnh5h.css';
import '../../css/e/e8xp_acfv.css';
import '../../css/a/aap9rebrz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco ys7iuvb8h"/><path class="wm-deco yg0053bat"/><path class="vze4wuf6n wm-deco"/><path class="i8u17sbvj wm-k"/><path class="qsxpgnh5h wm-a"/><path class="e8xp_acfv wm-s"/><path class="aap9rebrz wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:camera-plus-blueprint"} {...others} />);
}

export default Component;
