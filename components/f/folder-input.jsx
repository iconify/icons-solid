import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b4475l1rd.css';
import '../../css/c/c6u-y9y_i.css';
import '../../css/d/d7ynq8b8a.css';
import '../../css/k/k92kfybmq.css';
import '../../css/v/virtq__lr.css';
import '../../css/k/kpjy1n8cd.css';
import '../../css/i/igve58bvk.css';
import '../../css/d/dm8jrk1np.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="b4475l1rd wm-k"/><path class="c6u-y9y_i wm-deco"/><path class="d7ynq8b8a wm-k"/><path class="k92kfybmq wm-k"/><path class="virtq__lr wm-shadow"/><path class="kpjy1n8cd wm-shine"/><path class="igve58bvk wm-shine"/><path class="dm8jrk1np wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:folder-input"} {...others} />);
}

export default Component;
