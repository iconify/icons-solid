import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_5c6tkbx.css';
import '../../css/e/e-je8qbmd.css';
import '../../css/e/e7u148bcx.css';
import '../../css/d/dj64xac9x.css';
import '../../css/o/omhkghwpi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b_5c6tkbx"/><path class="e-je8qbmd"/><path class="e7u148bcx"/><path class="dj64xac9x"/><path class="omhkghwpi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-2-broken"} {...others} />);
}

export default Component;
