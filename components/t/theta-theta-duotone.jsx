import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/j/jlx4qv45b.css';
import '../../css/r/r8ryr5b0h.css';
import '../../css/s/spwaonbof.css';
import '../../css/x/xjc3gcc0s.css';
import '../../css/i/ins73nbml.css';
import '../../css/b/bdbb36_5a.css';
import '../../css/v/v2nmbtdke.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="jlx4qv45b"/></g><path class="r8ryr5b0h"/><path class="spwaonbof"/><path class="xjc3gcc0s"/><path class="ins73nbml"/><path class="bdbb36_5a"/><path class="v2nmbtdke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:theta-theta-duotone"} {...others} />);
}

export default Component;
