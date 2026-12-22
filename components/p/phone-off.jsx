import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c4rzi4gku.css';
import '../../css/f/fdulgcc3k.css';
import '../../css/o/o-6j6bb3k.css';
import '../../css/t/tzsarrb9k.css';
import '../../css/y/yw4eoci0c.css';
import '../../css/x/xzkietbwh.css';
import '../../css/a/acx0z6b_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="c4rzi4gku"/><path class="fdulgcc3k"/><path class="o-6j6bb3k"/><path class="tzsarrb9k"/><path class="yw4eoci0c"/><path class="xzkietbwh"/><path class="acx0z6b_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:phone-off"} {...others} />);
}

export default Component;
