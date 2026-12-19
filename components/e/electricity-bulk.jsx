import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/plk-kdcwn.css';
import '../../css/b/b7syzvb7b.css';
import '../../css/f/f0fyujk4r.css';
import '../../css/x/xu8dqwb_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="plk-kdcwn"/><path class="b7syzvb7b"/><path class="f0fyujk4r"/><path class="xu8dqwb_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:electricity-bulk"} {...others} />);
}

export default Component;
