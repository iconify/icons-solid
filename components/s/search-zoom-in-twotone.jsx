import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtv-cmxuc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/z_pmqpftd.css';
import '../../css/l/l_n39mbhw.css';
import '../../css/u/u88txmbwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jtv-cmxuc"/><g class="n52mgrb1s"><path class="z_pmqpftd"/><path class="l_n39mbhw"/></g><path class="u88txmbwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-in-twotone"} {...others} />);
}

export default Component;
