import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o2e8pkbvs.css';
import '../../css/p/pwi7j5b3g.css';
import '../../css/c/c7mge40cp.css';
import '../../css/s/suko9-b7v.css';
import '../../css/i/il7yppb2p.css';
import '../../css/c/cfhqsccdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o2e8pkbvs wm-k"/><circle class="pwi7j5b3g wm-k"/><circle class="c7mge40cp wm-k"/><path class="suko9-b7v wm-k"/><path class="il7yppb2p wm-a"/><rect class="cfhqsccdj wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:forklift"} {...others} />);
}

export default Component;
