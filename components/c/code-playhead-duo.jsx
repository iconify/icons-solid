import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ii5ycac-b.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/of44hm56s.css';
import '../../css/q/qdn4pmbua.css';
import '../../css/z/zuqzdjb-f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ii5ycac-b secondary"/><g class="dt0cm9dhy primary"><path class="of44hm56s"/><path class="qdn4pmbua"/><path class="zuqzdjb-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:code-playhead-duo"} {...others} />);
}

export default Component;
