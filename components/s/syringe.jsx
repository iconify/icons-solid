import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sa94uzaye.css';
import '../../css/a/am8hg0qrf.css';
import '../../css/b/br4lmvbjp.css';
import '../../css/r/rvki0jbzk.css';
import '../../css/d/dat5qmb_q.css';
import '../../css/b/b9_sj4bnz.css';
import '../../css/l/l3o38pvue.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sa94uzaye"/><path class="am8hg0qrf"/><path class="br4lmvbjp"/><path class="rvki0jbzk"/><path class="dat5qmb_q"/><path class="b9_sj4bnz"/><path class="l3o38pvue"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:syringe"} {...others} />);
}

export default Component;
