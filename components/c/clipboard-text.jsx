import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wz67o019l.css';
import '../../css/d/dqxnvd4sm.css';
import '../../css/o/olau19snx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wz67o019l"/><path class="dqxnvd4sm"/><path class="olau19snx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:clipboard-text"} {...others} />);
}

export default Component;
