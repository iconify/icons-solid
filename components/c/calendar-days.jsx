import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/l/lywhrp4mm.css';
import '../../css/a/azwka_erb.css';
import '../../css/m/mmdd8pgjg.css';
import '../../css/r/rxkndkbot.css';
import '../../css/n/n3me2kbus.css';
import '../../css/d/d78jit-ts.css';
import '../../css/d/dmv2fcbmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="lywhrp4mm"/><path class="azwka_erb"/><path class="mmdd8pgjg"/><path class="rxkndkbot"/><path class="n3me2kbus"/><path class="d78jit-ts"/><path class="dmv2fcbmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendar-days"} {...others} />);
}

export default Component;
