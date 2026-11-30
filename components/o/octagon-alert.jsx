import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/homs_ubrp.css';
import '../../css/x/xjz3q7b1c.css';
import '../../css/x/xgihi-b8v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="homs_ubrp"/><path class="xjz3q7b1c"/><path class="xgihi-b8v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:octagon-alert"} {...others} />);
}

export default Component;
