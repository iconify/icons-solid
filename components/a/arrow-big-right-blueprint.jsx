import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/u3lierbcf.css';
import '../../css/q/q1gxjppio.css';
import '../../css/x/xupe0ib4r.css';
import '../../css/v/v6dsklb5v.css';
import '../../css/m/mc-8snigj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="u3lierbcf wm-deco"/><path class="q1gxjppio wm-deco"/><path class="wm-deco xupe0ib4r"/><path class="v6dsklb5v"/><path class="mc-8snigj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-big-right-blueprint"} {...others} />);
}

export default Component;
