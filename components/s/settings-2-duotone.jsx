import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/j/jx-v16bsv.css';
import '../../css/n/n7n5facam.css';
import '../../css/s/srjde3olc.css';
import '../../css/i/ib97bsb5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="jx-v16bsv"/><path class="n7n5facam"/><path class="srjde3olc"/><path class="ib97bsb5f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:settings-2-duotone"} {...others} />);
}

export default Component;
