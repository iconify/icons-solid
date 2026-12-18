import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbgv5hbgu.css';
import '../../css/a/ag0qfytky.css';
import '../../css/x/xhfw6zb5d.css';
import '../../css/r/rzd9cecwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vbgv5hbgu"/><path class="ag0qfytky"/><path class="xhfw6zb5d"/><path class="rzd9cecwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:alarm-clock"} {...others} />);
}

export default Component;
