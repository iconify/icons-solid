import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z8xb6cbxp.css';
import '../../css/d/d3i8gwbvo.css';
import '../../css/n/nf6y-kbry.css';
import '../../css/c/c5t115b9s.css';
import '../../css/h/hchfz2h3t.css';
import '../../css/v/vuuk3cchh.css';
import '../../css/m/mzducebtt.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="z8xb6cbxp"/><path class="d3i8gwbvo"/><path class="nf6y-kbry"/><path class="c5t115b9s"/><path class="hchfz2h3t"/><path class="vuuk3cchh"/><path class="mzducebtt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:pr-4x3"} {...others} />);
}

export default Component;
