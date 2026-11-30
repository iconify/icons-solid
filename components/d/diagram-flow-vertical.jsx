import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ycmmbvz3k.css';
import '../../css/k/k_xz55bmk.css';
import '../../css/n/nh2e_mbch.css';
import '../../css/g/g9fdw4bev.css';
import '../../css/e/ei52tbc0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ycmmbvz3k"/><path class="k_xz55bmk"/><path class="nh2e_mbch"/><path class="g9fdw4bev"/><path class="ei52tbc0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:diagram-flow-vertical"} {...others} />);
}

export default Component;
