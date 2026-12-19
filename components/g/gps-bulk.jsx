import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nfslp0bnd.css';
import '../../css/t/t5nauobqr.css';
import '../../css/x/xooopkf4h.css';
import '../../css/o/om8y_zbjo.css';
import '../../css/q/qi35vjb8z.css';
import '../../css/j/jzw3x1bvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nfslp0bnd"/><path class="t5nauobqr"/><path class="xooopkf4h"/><path class="om8y_zbjo"/><path class="qi35vjb8z"/><path class="jzw3x1bvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gps-bulk"} {...others} />);
}

export default Component;
