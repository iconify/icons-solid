import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qihl12fdp.css';
import '../../css/l/lr3oizbnq.css';
import '../../css/w/wonyyng6w.css';
import '../../css/e/e9lhrccks.css';
import '../../css/z/zbekpl52i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qihl12fdp"/><path class="lr3oizbnq"/><path class="wonyyng6w"/><path class="e9lhrccks"/><path class="qihl12fdp"/><path class="zbekpl52i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:candy-cane-duotone"} {...others} />);
}

export default Component;
