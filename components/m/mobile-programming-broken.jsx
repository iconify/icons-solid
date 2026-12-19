import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r4ihbwb9b.css';
import '../../css/k/k9k-mlb4e.css';
import '../../css/b/bt6aa3bhi.css';
import '../../css/m/mpqityqjq.css';
import '../../css/f/flluirwgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r4ihbwb9b"/><path class="k9k-mlb4e"/><path class="bt6aa3bhi"/><path class="mpqityqjq"/><path class="flluirwgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mobile-programming-broken"} {...others} />);
}

export default Component;
