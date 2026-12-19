import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/baohtv_ae.css';
import '../../css/l/lxyc36bvn.css';
import '../../css/b/b7unwp1yy.css';
import '../../css/u/u8d9v2jvc.css';
import '../../css/v/v5e2nnb_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="baohtv_ae"/><path class="lxyc36bvn"/><path class="b7unwp1yy"/><path class="u8d9v2jvc"/><path class="v5e2nnb_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:presention-chart-outline"} {...others} />);
}

export default Component;
