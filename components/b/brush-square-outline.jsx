import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fvd8w4bwl.css';
import '../../css/r/rua1tkhaf.css';
import '../../css/z/z1t7zfbcx.css';
import '../../css/m/m2lr_kqup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fvd8w4bwl"/><path class="rua1tkhaf"/><path class="z1t7zfbcx"/><path class="m2lr_kqup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-square-outline"} {...others} />);
}

export default Component;
