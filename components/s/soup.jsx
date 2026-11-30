import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wk_udey_r.css';
import '../../css/s/svr84pbzt.css';
import '../../css/p/p3jgb49db.css';
import '../../css/n/ntqzxok5v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wk_udey_r"/><path class="svr84pbzt"/><path class="p3jgb49db"/><path class="ntqzxok5v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:soup"} {...others} />);
}

export default Component;
