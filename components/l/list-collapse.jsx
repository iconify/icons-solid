import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gt4o48b6b.css';
import '../../css/u/ubo1e8jgj.css';
import '../../css/n/nfodp1igr.css';
import '../../css/n/n_ovinbfh.css';
import '../../css/a/avin-xy2h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gt4o48b6b wm-shadow"/><path class="ubo1e8jgj wm-k"/><path class="nfodp1igr wm-k"/><path class="n_ovinbfh wm-a"/><path class="avin-xy2h wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:list-collapse"} {...others} />);
}

export default Component;
