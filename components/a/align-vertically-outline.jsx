import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ixym3bc2c.css';
import '../../css/o/or-jut4ie.css';
import '../../css/g/gt3d_kbhd.css';
import '../../css/z/zwvbwqcxa.css';
import '../../css/e/ehv4om2wx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ixym3bc2c"/><path class="or-jut4ie"/><path class="gt3d_kbhd"/><path class="zwvbwqcxa"/><path class="ehv4om2wx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-vertically-outline"} {...others} />);
}

export default Component;
