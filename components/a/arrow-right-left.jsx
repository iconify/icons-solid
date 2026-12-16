import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s5pf93bcu.css';
import '../../css/t/tvr-_uwsy.css';
import '../../css/l/lsvkvsbcx.css';
import '../../css/r/rzq5yt0zt.css';
import '../../css/i/igprb881d.css';
import '../../css/i/ihipqhxnm.css';
import '../../css/l/lhrjwx3cx.css';
import '../../css/d/d42r22d9m.css';
import '../../css/b/bc6jdgb0v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s5pf93bcu wm-shadow"/><path class="tvr-_uwsy wm-shadow"/><path class="lsvkvsbcx"/><path class="rzq5yt0zt"/><path class="igprb881d"/><path class="ihipqhxnm"/><path class="lhrjwx3cx wm-shine"/><path class="d42r22d9m wm-shine"/><path class="bc6jdgb0v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:arrow-right-left"} {...others} />);
}

export default Component;
