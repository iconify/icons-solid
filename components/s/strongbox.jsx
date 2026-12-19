import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/tqe9rbcvk.css';
import '../../css/y/ymyia7byq.css';
import '../../css/t/tz25avbzr.css';
import '../../css/f/ffd0zcbnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="tqe9rbcvk"/><path class="ymyia7byq"/><path class="tz25avbzr"/><path class="ffd0zcbnx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:strongbox"} {...others} />);
}

export default Component;
