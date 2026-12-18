import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c_1id06np.css';
import '../../css/b/bjhusbbym.css';
import '../../css/b/bly44fbjq.css';
import '../../css/q/qasbajlxq.css';
import '../../css/e/eudjce53i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="c_1id06np"/><path class="bjhusbbym"/><path class="bly44fbjq"/><path class="qasbajlxq"/><path class="eudjce53i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:headset"} {...others} />);
}

export default Component;
