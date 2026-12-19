import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vz3t3ybuh.css';
import '../../css/u/u2n9ln55u.css';
import '../../css/t/tntvwfp3l.css';
import '../../css/s/s9dnoabzy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vz3t3ybuh"/><path class="u2n9ln55u"/><path class="tntvwfp3l"/><path class="s9dnoabzy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-2-school-learning-twotone"} {...others} />);
}

export default Component;
