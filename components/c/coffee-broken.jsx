import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rl85iod8s.css';
import '../../css/n/nck8-hj0g.css';
import '../../css/i/iddczfbmw.css';
import '../../css/b/b_ximwbyo.css';
import '../../css/s/snau9g3tm.css';
import '../../css/y/y4kdfxb7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rl85iod8s"/><path class="nck8-hj0g"/><path class="iddczfbmw"/><path class="b_ximwbyo"/><path class="snau9g3tm"/><path class="y4kdfxb7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coffee-broken"} {...others} />);
}

export default Component;
