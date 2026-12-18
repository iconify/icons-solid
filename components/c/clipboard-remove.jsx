import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/woxzi003r.css';
import '../../css/a/anz0zgr1w.css';
import '../../css/o/olau19snx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="woxzi003r"/><path class="anz0zgr1w"/><path class="olau19snx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:clipboard-remove"} {...others} />);
}

export default Component;
