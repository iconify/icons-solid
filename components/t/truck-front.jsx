import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lq9q92bmg.css';
import '../../css/g/g9px5kbya.css';
import '../../css/s/s8lzxi75b.css';
import '../../css/z/zam_xccuo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="lq9q92bmg"/><path class="g9px5kbya"/><path class="s8lzxi75b"/><path class="zam_xccuo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:truck-front"} {...others} />);
}

export default Component;
