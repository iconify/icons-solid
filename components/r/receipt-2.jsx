import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/klpatrehb.css';
import '../../css/d/dj64xac9x.css';
import '../../css/b/b8ioimb7s.css';
import '../../css/o/omhkghwpi.css';
import '../../css/u/uikyf9nte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="klpatrehb"/><path class="dj64xac9x"/><path class="b8ioimb7s"/><path class="omhkghwpi"/><path class="uikyf9nte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-2"} {...others} />);
}

export default Component;
