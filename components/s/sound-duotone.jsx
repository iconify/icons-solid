import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/frwgd9b2v.css';
import '../../css/v/v8y4sur4g.css';
import '../../css/r/r8t6z5l3n.css';
import '../../css/m/mugivz0-z.css';
import '../../css/n/nvqk1qbvw.css';
import '../../css/v/v9uig27kr.css';
import '../../css/a/abm417obg.css';
import '../../css/h/hdy01qb3c.css';
import '../../css/r/rwtzejz-g.css';
import '../../css/z/zjo6u8b9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="frwgd9b2v"/><path class="v8y4sur4g"/><path class="r8t6z5l3n"/><path class="mugivz0-z"/><path class="nvqk1qbvw"/></g><path class="v9uig27kr"/><path class="abm417obg"/><path class="hdy01qb3c"/><path class="rwtzejz-g"/><path class="zjo6u8b9v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sound-duotone"} {...others} />);
}

export default Component;
