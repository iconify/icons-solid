import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/ddy16q74c.css';
import '../../css/q/q-b8lfbcq.css';
import '../../css/x/x2_ep4-qc.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="ddy16q74c"/><path class="q-b8lfbcq"/><path class="x2_ep4-qc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tt-4x3"} {...others} />);
}

export default Component;
