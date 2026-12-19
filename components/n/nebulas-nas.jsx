import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/eg_7jac0a.css';
import '../../css/n/n5upt8_ez.css';
import '../../css/h/hp_t1sb6m.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="eg_7jac0a"/><path class="n5upt8_ez"/><path class="hp_t1sb6m"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:nebulas-nas"} {...others} />);
}

export default Component;
