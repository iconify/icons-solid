import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/o2odfcc8g.css';
import '../../css/q/q16jy4ofs.css';
import '../../css/q/q44vtyb-i.css';
import '../../css/a/a71jv3bda.css';
import '../../css/e/eywuiebdg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="o2odfcc8g"/><path class="q16jy4ofs"/><path class="q44vtyb-i"/><path class="a71jv3bda"/><path class="eywuiebdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:smart-bulb"} {...others} />);
}

export default Component;
