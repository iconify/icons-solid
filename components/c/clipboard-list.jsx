import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i3g97zb1h.css';
import '../../css/f/fb9lh8yex.css';
import '../../css/a/a_y3ck9io.css';
import '../../css/r/ram9yjb3o.css';
import '../../css/h/h9qpsussm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="i3g97zb1h"/><path class="fb9lh8yex"/><path class="a_y3ck9io"/><path class="ram9yjb3o"/><path class="h9qpsussm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:clipboard-list"} {...others} />);
}

export default Component;
