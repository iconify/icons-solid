import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/feo0iu1bl.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/m/mvawa_bgi.css';
import '../../css/j/jcf5yeb3a.css';
import '../../css/e/e9onpxb4g.css';
import '../../css/e/e3kb2piat.css';
import '../../css/b/b5-ziqb9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="feo0iu1bl"/><path class="s7ohnhblw"/><path class="mvawa_bgi"/><path class="jcf5yeb3a"/><path class="e9onpxb4g"/><path class="e3kb2piat"/><path class="b5-ziqb9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-download"} {...others} />);
}

export default Component;
