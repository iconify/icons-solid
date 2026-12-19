import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bns2rl3-g.css';
import '../../css/z/zy3c91bmp.css';
import '../../css/d/d-znj7b9z.css';
import '../../css/z/zfcua5blt.css';
import '../../css/c/cr7xcywzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bns2rl3-g"/><path class="zy3c91bmp"/><path class="d-znj7b9z"/><path class="zfcua5blt"/><path class="cr7xcywzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-3-broken"} {...others} />);
}

export default Component;
