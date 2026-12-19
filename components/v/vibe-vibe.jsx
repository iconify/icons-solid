import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/w/wojd4nwkr.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/m/mjwn_yfiq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="wojd4nwkr"/><path class="ey-iqibqg"/><path class="mjwn_yfiq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vibe-vibe"} {...others} />);
}

export default Component;
