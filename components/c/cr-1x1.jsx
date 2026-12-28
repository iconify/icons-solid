import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x2ob6bc_q.css';
import '../../css/p/puz9n3kgj.css';
import '../../css/c/cpfbo7rrl.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="x2ob6bc_q"/><path class="puz9n3kgj"/><path class="cpfbo7rrl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cr-1x1"} {...others} />);
}

export default Component;
