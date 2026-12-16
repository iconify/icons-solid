import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/en33fhgen.css';
import '../../css/x/x12kt1bnu.css';
import '../../css/e/e-m1i5bgg.css';
import '../../css/v/vnyb08bmk.css';
import '../../css/p/pdm4jiogk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="en33fhgen wm-deco"/><path class="wm-deco x12kt1bnu"/><path class="e-m1i5bgg wm-k"/><path class="vnyb08bmk wm-a"/><path class="pdm4jiogk wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:square-split-horizontal-blueprint"} {...others} />);
}

export default Component;
