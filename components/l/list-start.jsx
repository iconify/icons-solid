import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gt4o48b6b.css';
import '../../css/u/ubo1e8jgj.css';
import '../../css/n/nfodp1igr.css';
import '../../css/s/sxp_tkbgj.css';
import '../../css/z/zsp4edxvb.css';
import '../../css/v/v9ittx5ib.css';
import '../../css/t/twf17obji.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gt4o48b6b wm-shadow"/><path class="ubo1e8jgj wm-k"/><path class="nfodp1igr wm-k"/><path class="sxp_tkbgj wm-a"/><path class="wm-a zsp4edxvb"/><path class="v9ittx5ib wm-a"/><path class="twf17obji wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:list-start"} {...others} />);
}

export default Component;
