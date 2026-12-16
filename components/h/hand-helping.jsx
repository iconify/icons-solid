import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f0ksxbcjg.css';
import '../../css/f/fa3ejgiac.css';
import '../../css/u/utegey_8u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f0ksxbcjg wm-k"/><path class="fa3ejgiac wm-k"/><path class="utegey_8u wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:hand-helping"} {...others} />);
}

export default Component;
