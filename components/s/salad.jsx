import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zru6r6b_w.css';
import '../../css/o/o3dj2db-m.css';
import '../../css/w/wk_udey_r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zru6r6b_w"/><path class="o3dj2db-m"/><path class="wk_udey_r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:salad"} {...others} />);
}

export default Component;
