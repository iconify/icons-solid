import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a7hpe1byj.css';
import '../../css/f/ftae9kbgg.css';
import '../../css/t/tk4h36tad.css';
import '../../css/a/asw1qdexc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a7hpe1byj"/><path class="ftae9kbgg"/><path class="tk4h36tad"/><path class="asw1qdexc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-15-seconds"} {...others} />);
}

export default Component;
