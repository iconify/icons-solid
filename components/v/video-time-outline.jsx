import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m1mipvhhn.css';
import '../../css/b/bfaeoobfb.css';
import '../../css/y/ymq4gtb0t.css';
import '../../css/g/gyar64b7d.css';
import '../../css/f/f_nfqtbqu.css';
import '../../css/f/fqx-0bcqa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m1mipvhhn"/><path class="bfaeoobfb"/><path class="ymq4gtb0t"/><path class="gyar64b7d"/><path class="f_nfqtbqu"/><path class="fqx-0bcqa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-time-outline"} {...others} />);
}

export default Component;
