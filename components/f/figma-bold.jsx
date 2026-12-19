import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/akaa9xbeh.css';
import '../../css/l/lvqylbckv.css';
import '../../css/v/vi8b0_bok.css';
import '../../css/f/fovanxb5y.css';
import '../../css/t/tbbq2qbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="akaa9xbeh"/><path class="lvqylbckv"/><path class="vi8b0_bok"/><path class="fovanxb5y"/><path class="tbbq2qbjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:figma-bold"} {...others} />);
}

export default Component;
