import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u148y6bbs.css';
import '../../css/r/r5fh8hb_m.css';
import '../../css/z/zsp4_0b9l.css';
import '../../css/t/tudutckwn.css';
import '../../css/t/tttoambcj.css';
import '../../css/i/i38xw1bci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="u148y6bbs"><path class="r5fh8hb_m"/><path class="zsp4_0b9l"/><path class="tudutckwn"/><path class="tttoambcj"/><path class="i38xw1bci"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bill-broken"} {...others} />);
}

export default Component;
