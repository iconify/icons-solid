import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/zfuma910l.css';
import '../../css/f/f1rjn5n9d.css';
import '../../css/o/of52wgbuj.css';
import '../../css/c/ck7l1rbex.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="gp_8x1bzb"><path class="zfuma910l"/><path class="f1rjn5n9d"/><path class="of52wgbuj"/><path class="ck7l1rbex"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-bar-increasing"} {...others} />);
}

export default Component;
