import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vrru0qblr.css';
import '../../css/j/j_yd98bfw.css';
import '../../css/z/ziz0o5big.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vrru0qblr"/><path class="j_yd98bfw"/><path class="ziz0o5big"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shield-keyhole"} {...others} />);
}

export default Component;
