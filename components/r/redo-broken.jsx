import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/th7l4qbfv.css';
import '../../css/f/f1my25bwx.css';
import '../../css/b/biv86gb5b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="th7l4qbfv"/><path class="f1my25bwx"/><path class="biv86gb5b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:redo-broken"} {...others} />);
}

export default Component;
