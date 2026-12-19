import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-2g2_bvn.css';
import '../../css/d/dtkfd1bzi.css';
import '../../css/f/fb9ce3zxw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b-2g2_bvn"/><path class="dtkfd1bzi"/><path class="fb9ce3zxw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:favorite-chart"} {...others} />);
}

export default Component;
