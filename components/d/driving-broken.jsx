import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/csij0fb0u.css';
import '../../css/z/z83z5rbwr.css';
import '../../css/v/v4e3hyb7j.css';
import '../../css/p/p1di0prju.css';
import '../../css/w/wafjombsv.css';
import '../../css/v/vxtdignkl.css';
import '../../css/s/sf8u7kgyl.css';
import '../../css/p/pq5xj2bli.css';
import '../../css/a/alnqrsbug.css';
import '../../css/p/pq47db6wl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="csij0fb0u"/><path class="z83z5rbwr"/><path class="v4e3hyb7j"/><path class="p1di0prju"/><path class="wafjombsv"/><path class="vxtdignkl"/><path class="sf8u7kgyl"/><path class="pq5xj2bli"/><path class="alnqrsbug"/><path class="pq47db6wl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driving-broken"} {...others} />);
}

export default Component;
