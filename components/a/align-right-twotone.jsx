import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lh19cvboo.css';
import '../../css/k/k42tiupnv.css';
import '../../css/v/vsj1x5b_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lh19cvboo"/><path class="k42tiupnv"/><path class="vsj1x5b_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-right-twotone"} {...others} />);
}

export default Component;
