import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pyb6lkbll.css';
import '../../css/v/v-3mt6bfq.css';
import '../../css/l/lyh8c17jd.css';
import '../../css/c/c2dnvcrtr.css';
import '../../css/a/adodp5b2b.css';
import '../../css/k/kp6tcdbcf.css';
import '../../css/j/jq44laboz.css';
import '../../css/d/dg4eq011m.css';
import '../../css/c/cjtp0dj_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pyb6lkbll"/><path class="v-3mt6bfq"/><path class="lyh8c17jd"/><path class="c2dnvcrtr"/><path class="adodp5b2b"/><path class="kp6tcdbcf"/><path class="jq44laboz"/><path class="dg4eq011m"/><path class="v-3mt6bfq"/><path class="cjtp0dj_p"/><path class="lyh8c17jd"/><path class="c2dnvcrtr"/><path class="adodp5b2b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chess-queen-duotone"} {...others} />);
}

export default Component;
