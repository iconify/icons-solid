import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t0jv1k65j.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/x/xnw7m8b2i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t0jv1k65j"/><path class="dc5vknbtb"/><path class="xnw7m8b2i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-2-twotone"} {...others} />);
}

export default Component;
