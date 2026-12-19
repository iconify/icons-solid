import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/l_1bgzbyu.css';
import '../../css/f/f45djb06t.css';
import '../../css/i/i2p61i-lw.css';
import '../../css/d/dlj8z8jpr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="l_1bgzbyu"/><path class="f45djb06t"/><path class="i2p61i-lw"/><path class="dlj8z8jpr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ftx-token-ftt"} {...others} />);
}

export default Component;
