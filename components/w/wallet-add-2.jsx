import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k_j0rv86e.css';
import '../../css/w/ww2_hpy0d.css';
import '../../css/s/sz0kxzb4t.css';
import '../../css/w/wibkd91cj.css';
import '../../css/x/xee-89gou.css';
import '../../css/p/pqgz2ubon.css';
import '../../css/w/w4lm3kgxu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k_j0rv86e"/><path class="ww2_hpy0d"/><path class="sz0kxzb4t"/><path class="wibkd91cj"/><path class="xee-89gou"/><path class="pqgz2ubon"/><path class="w4lm3kgxu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-add-2"} {...others} />);
}

export default Component;
