import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vo4qmf9cp.css';
import '../../css/h/h5yspl0zz.css';
import '../../css/m/mdt2u9s_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="vo4qmf9cp"/><path class="h5yspl0zz"/><path class="mdt2u9s_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-video"} {...others} />);
}

export default Component;
