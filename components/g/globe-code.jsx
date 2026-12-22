import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v1w_zxbdu.css';
import '../../css/n/nd582ybvh.css';
import '../../css/e/eg2ptgzzu.css';
import '../../css/h/hzl1jkbeq.css';
import '../../css/w/whdq212lk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v1w_zxbdu"/><path class="nd582ybvh"/><path class="eg2ptgzzu"/><path class="hzl1jkbeq"/><path class="whdq212lk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:globe-code"} {...others} />);
}

export default Component;
