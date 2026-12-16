import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/o-llfvbnk.css';
import '../../css/c/czq-a1_uw.css';
import '../../css/i/in_crv6mu.css';
import '../../css/s/sjm6l7bck.css';
import '../../css/o/o7mma7d-s.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="o-llfvbnk"/><path class="czq-a1_uw wm-shine"/><path class="in_crv6mu wm-k"/><path class="sjm6l7bck wm-a"/><path class="o7mma7d-s wm-s"/><path class="i49wp7b0m wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:git-cherry-pick"} {...others} />);
}

export default Component;
