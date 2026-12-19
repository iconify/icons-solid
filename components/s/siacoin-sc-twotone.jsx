import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pt-5-7b8m.css';
import '../../css/a/ap4vhkb9k.css';
import '../../css/d/dmz-0sbre.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="pt-5-7b8m"/><path class="ap4vhkb9k"/><path class="dmz-0sbre"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:siacoin-sc-twotone"} {...others} />);
}

export default Component;
