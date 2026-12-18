import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/zfuma910l.css';
import '../../css/w/we013mbpk.css';
import '../../css/o/of52wgbuj.css';
import '../../css/j/jrqq-cb6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="gp_8x1bzb"><path class="zfuma910l"/><path class="we013mbpk"/><path class="of52wgbuj"/><path class="jrqq-cb6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-bar-decreasing"} {...others} />);
}

export default Component;
