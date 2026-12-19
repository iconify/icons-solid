import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-2g2_bvn.css';
import '../../css/q/qel-iponp.css';
import '../../css/f/fb9ce3zxw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b-2g2_bvn"/><path class="qel-iponp"/><path class="fb9ce3zxw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:favorite-chart-twotone"} {...others} />);
}

export default Component;
