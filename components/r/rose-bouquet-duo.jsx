import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zl_k_bn8u.css';
import '../../css/l/l0z6rqw8o.css';
import '../../css/s/s8d_rjzbs.css';
import '../../css/k/kom6976se.css';
import '../../css/w/w85ykqf4m.css';
import '../../css/g/gcl6whs9l.css';
import '../../css/w/w9g0usg4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zl_k_bn8u"/><path class="l0z6rqw8o wm-a"/><circle class="s8d_rjzbs wm-a"/><path class="kom6976se"/><path class="w85ykqf4m wm-a"/><circle class="gcl6whs9l wm-a"/><path class="w9g0usg4q wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rose-bouquet-duo"} {...others} />);
}

export default Component;
