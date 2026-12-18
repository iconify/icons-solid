import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wyxif1wdo.css';
import '../../css/l/ltylei41x.css';
import '../../css/s/sv4x0-m8l.css';
import '../../css/t/t-007b-3c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wyxif1wdo"/><path class="ltylei41x"/><path class="sv4x0-m8l"/><path class="t-007b-3c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:receipt-search"} {...others} />);
}

export default Component;
