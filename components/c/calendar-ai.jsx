import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zh99xvb4w.css';
import '../../css/k/kt9bup-xs.css';
import '../../css/s/sdfjzjc5l.css';
import '../../css/z/z2-944b9i.css';
import '../../css/r/r22fadzjb.css';
import '../../css/k/kdhy_vbgu.css';
import '../../css/a/aslcv9brj.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zh99xvb4w"/><path class="kt9bup-xs"/><path class="sdfjzjc5l"/><path class="z2-944b9i"/><path class="r22fadzjb"/><path class="kdhy_vbgu"/><path class="aslcv9brj"/><path class="qeb0icuyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendar-ai"} {...others} />);
}

export default Component;
