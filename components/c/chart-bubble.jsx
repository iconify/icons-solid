import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/aek73dgnk.css';
import '../../css/y/y7m2kyl1p.css';
import '../../css/e/eq7cce84m.css';
import '../../css/r/r0hhd5y6j.css';
import '../../css/p/pb56ldmto.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="aek73dgnk wm-shadow"/><path class="wm-shadow y7m2kyl1p"/><path class="eq7cce84m"/><path class="r0hhd5y6j"/><path class="pb56ldmto"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:chart-bubble"} {...others} />);
}

export default Component;
