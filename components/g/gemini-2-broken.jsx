import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-xl1qbrf.css';
import '../../css/n/n4a6v5bir.css';
import '../../css/g/g7seq7bqj.css';
import '../../css/b/bxoepibpe.css';
import '../../css/i/ieke-tyhf.css';
import '../../css/u/ugzqmcc4q.css';
import '../../css/f/f-ysdub_b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b-xl1qbrf"/><path class="n4a6v5bir"/><path class="g7seq7bqj"/><path class="bxoepibpe"/><path class="ieke-tyhf"/><path class="ugzqmcc4q"/><path class="f-ysdub_b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gemini-2-broken"} {...others} />);
}

export default Component;
