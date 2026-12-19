import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zv6pamd2e.css';
import '../../css/p/pkg1cwb8e.css';
import '../../css/e/epn01c6hl.css';
import '../../css/x/x62np5b7z.css';
import '../../css/h/hwk-0-b1l.css';
import '../../css/t/tznysobnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zv6pamd2e"/><path class="pkg1cwb8e"/><path class="epn01c6hl"/><path class="x62np5b7z"/><path class="hwk-0-b1l"/><path class="tznysobnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:radio"} {...others} />);
}

export default Component;
