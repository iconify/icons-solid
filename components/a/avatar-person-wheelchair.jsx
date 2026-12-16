import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qeie28zba.css';
import '../../css/j/jx8kkko1k.css';
import '../../css/n/nvjfdvces.css';
import '../../css/c/cc2ye4bvd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qeie28zba wm-k"/><path class="jx8kkko1k wm-k"/><path class="nvjfdvces wm-k"/><path class="cc2ye4bvd wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:avatar-person-wheelchair"} {...others} />);
}

export default Component;
