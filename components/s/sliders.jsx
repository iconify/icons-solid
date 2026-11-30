import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c2kkmvb2d.css';
import '../../css/i/id0f36bub.css';
import '../../css/u/usooqfbau.css';
import '../../css/a/a2erv8sff.css';
import '../../css/u/ud8udvibr.css';
import '../../css/y/yr2o04t1m.css';
import '../../css/n/ngv_d4bsm.css';
import '../../css/e/emd5ykbgi.css';
import '../../css/s/snxxcs5hi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c2kkmvb2d"/><path class="id0f36bub"/><path class="usooqfbau"/><path class="a2erv8sff"/><path class="ud8udvibr"/><path class="yr2o04t1m"/><path class="ngv_d4bsm"/><path class="emd5ykbgi"/><path class="snxxcs5hi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sliders"} {...others} />);
}

export default Component;
