import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tgrq921at.css';
import '../../css/i/igkhvfdmh.css';
import '../../css/c/c2p6gqb9b.css';
import '../../css/h/h_ytrb1vr.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="tgrq921at"/><path class="igkhvfdmh"/><path class="c2p6gqb9b"/><path class="h_ytrb1vr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:pg-4x3"} {...others} />);
}

export default Component;
