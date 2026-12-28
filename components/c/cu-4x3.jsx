import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9pj2tb3i.css';
import '../../css/d/d3i8gwbvo.css';
import '../../css/k/klnx-t29h.css';
import '../../css/c/c5t115b9s.css';
import '../../css/e/ejjgkubxe.css';
import '../../css/g/g10333blk.css';
import '../../css/m/mzducebtt.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="y9pj2tb3i"/><path class="d3i8gwbvo"/><path class="klnx-t29h"/><path class="c5t115b9s"/><path class="ejjgkubxe"/><path class="g10333blk"/><path class="mzducebtt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cu-4x3"} {...others} />);
}

export default Component;
