import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rdtn29k2f.css';
import '../../css/f/fmy6iebug.css';
import '../../css/l/lyg3ibcbj.css';
import '../../css/f/foipgeybq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rdtn29k2f wm-k"/><path class="fmy6iebug wm-k"/><path class="lyg3ibcbj wm-k"/><path class="foipgeybq wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:bug-off"} {...others} />);
}

export default Component;
