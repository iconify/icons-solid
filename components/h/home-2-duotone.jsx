import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z3jnqwbaf.css';
import '../../css/w/wgc-bccfz.css';
import '../../css/i/iy1tzcc4a.css';
import '../../css/z/zzhtiabfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z3jnqwbaf"/><path class="wgc-bccfz"/></g><path class="iy1tzcc4a"/><path class="zzhtiabfu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-2-duotone"} {...others} />);
}

export default Component;
