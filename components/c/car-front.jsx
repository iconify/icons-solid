import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cqkr0g04s.css';
import '../../css/k/k8fch-ccu.css';
import '../../css/z/zp_1k4bvi.css';
import '../../css/s/suo75hrss.css';
import '../../css/t/tup522bqb.css';
import '../../css/c/cf17zgbnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="cqkr0g04s"/><path class="k8fch-ccu"/><path class="zp_1k4bvi"/><path class="suo75hrss"/><path class="tup522bqb"/><path class="cf17zgbnk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:car-front"} {...others} />);
}

export default Component;
