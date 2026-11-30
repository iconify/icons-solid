import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cextewm6n.css';
import '../../css/z/zisxf-bxi.css';
import '../../css/k/k1uo7ob9t.css';
import '../../css/q/qkwx3ebbt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="cextewm6n"/><path class="zisxf-bxi"/><path class="k1uo7ob9t"/><path class="qkwx3ebbt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-circle"} {...others} />);
}

export default Component;
