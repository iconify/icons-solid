import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dv3fet_aa.css';
import '../../css/a/alfkeqg8q.css';
import '../../css/l/lcx2bubtl.css';
import '../../css/h/hwl6vwnpd.css';
import '../../css/s/snau9g3tm.css';
import '../../css/r/rqyrv5bdr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dv3fet_aa"/><path class="alfkeqg8q"/><path class="lcx2bubtl"/><path class="hwl6vwnpd"/><path class="snau9g3tm"/><path class="rqyrv5bdr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coffee-twotone"} {...others} />);
}

export default Component;
