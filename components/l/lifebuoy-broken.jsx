import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b--bjbc6k.css';
import '../../css/u/u3b1xccpd.css';
import '../../css/r/rtqkprbta.css';
import '../../css/s/s1rj1zb1b.css';
import '../../css/n/nklsycb4g.css';
import '../../css/r/ra8plrb6x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b--bjbc6k"/><path class="u3b1xccpd"/><path class="rtqkprbta"/><path class="s1rj1zb1b"/><path class="nklsycb4g"/><path class="ra8plrb6x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lifebuoy-broken"} {...others} />);
}

export default Component;
