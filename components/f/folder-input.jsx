import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/f5-jdub1f.css';
import '../../css/c/cg2ufvbgk.css';
import '../../css/w/wzrgy5b8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="f5-jdub1f"/><path class="cg2ufvbgk"/><path class="wzrgy5b8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-input"} {...others} />);
}

export default Component;
