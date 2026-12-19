import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w9t4z51wu.css';
import '../../css/d/d8eexibnr.css';
import '../../css/t/tpw1uacsj.css';
import '../../css/v/vx60v9pcm.css';
import '../../css/a/aymcy6h_w.css';
import '../../css/a/awkbbybfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="w9t4z51wu"/><path class="d8eexibnr"/><path class="tpw1uacsj"/><path class="vx60v9pcm"/><path class="aymcy6h_w"/><path class="awkbbybfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airpods-broken"} {...others} />);
}

export default Component;
