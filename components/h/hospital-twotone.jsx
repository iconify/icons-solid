import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yw2wdncae.css';
import '../../css/e/exvhpqbza.css';
import '../../css/z/zkjyovc1z.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/uwlk-_bxl.css';
import '../../css/p/pgapx0bfh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="yw2wdncae"/><path class="exvhpqbza"/><path class="zkjyovc1z"/><g class="n52mgrb1s"><path class="uwlk-_bxl"/><path class="pgapx0bfh"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hospital-twotone"} {...others} />);
}

export default Component;
