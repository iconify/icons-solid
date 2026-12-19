import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dz1yhzb0y.css';
import '../../css/g/g7seq7bqj.css';
import '../../css/b/bxoepibpe.css';
import '../../css/i/ieke-tyhf.css';
import '../../css/u/ugzqmcc4q.css';
import '../../css/f/f-ysdub_b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dz1yhzb0y"/><path class="g7seq7bqj"/><path class="bxoepibpe"/><path class="ieke-tyhf"/><path class="ugzqmcc4q"/><path class="f-ysdub_b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gemini-2"} {...others} />);
}

export default Component;
