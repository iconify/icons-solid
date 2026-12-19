import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g7sqrdbvk.css';
import '../../css/l/lfgv5wp5z.css';
import '../../css/z/z_4l0qo2d.css';
import '../../css/m/mpp7543fc.css';
import '../../css/d/d0dwi9bmy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g7sqrdbvk"/><path class="lfgv5wp5z"/><path class="z_4l0qo2d"/><path class="mpp7543fc"/><path class="d0dwi9bmy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-discount-bulk"} {...others} />);
}

export default Component;
