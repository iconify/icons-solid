import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/f/f2u9f3kjo.css';
import '../../css/l/lana_weph.css';
import '../../css/p/petj3ybnh.css';
import '../../css/g/gryjulb-z.css';
import '../../css/r/r1a8bxbdz.css';
import '../../css/n/nmio1cqud.css';
import '../../css/g/gi2cdmk3f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="f2u9f3kjo wm-deco"/><path class="lana_weph wm-deco"/><path class="petj3ybnh wm-deco"/><path class="gryjulb-z wm-k"/><path class="r1a8bxbdz wm-a"/><path class="nmio1cqud wm-k"/><path class="gi2cdmk3f wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rotate-3d-blueprint"} {...others} />);
}

export default Component;
