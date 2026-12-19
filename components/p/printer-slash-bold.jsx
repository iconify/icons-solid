import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xr3hw2bzd.css';
import '../../css/e/eufxk7r2o.css';
import '../../css/d/d59gavlic.css';
import '../../css/k/kg308ct5o.css';
import '../../css/i/imc7jy2vg.css';
import '../../css/s/sis4-ojup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xr3hw2bzd"/><path class="eufxk7r2o"/><path class="d59gavlic"/><path class="kg308ct5o"/><path class="imc7jy2vg"/><path class="sis4-ojup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:printer-slash-bold"} {...others} />);
}

export default Component;
