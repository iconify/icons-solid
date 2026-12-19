import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhyx2vbqt.css';
import '../../css/u/uidcqmb6n.css';
import '../../css/o/ofc2ikjoc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lhyx2vbqt"/><path class="uidcqmb6n"/><path class="ofc2ikjoc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-2"} {...others} />);
}

export default Component;
