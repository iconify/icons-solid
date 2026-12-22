import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t-zs0j1el.css';
import '../../css/s/srret8bmh.css';
import '../../css/x/xxihxtb6s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="t-zs0j1el"/><path class="srret8bmh"/><path class="xxihxtb6s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:move-right"} {...others} />);
}

export default Component;
