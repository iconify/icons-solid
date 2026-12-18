import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/l/lywhrp4mm.css';
import '../../css/g/gdx_ihbag.css';
import '../../css/b/bmfkyja7f.css';
import '../../css/c/c_b0q9b4q.css';
import '../../css/t/t4k2wsb5e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="lywhrp4mm"/><path class="gdx_ihbag"/><path class="bmfkyja7f"/><path class="c_b0q9b4q"/><path class="t4k2wsb5e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendar-range"} {...others} />);
}

export default Component;
