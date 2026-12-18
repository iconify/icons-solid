import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmoi9_uye.css';
import '../../css/z/z31le5brx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="20.5" x2="20.5" y1="3" y2="21"/><rect class="xmoi9_uye"/><rect class="z31le5brx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:object-align-right"} {...others} />);
}

export default Component;
