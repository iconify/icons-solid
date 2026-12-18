import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ucd5nr6yu.css';
import '../../css/x/xvzbg0bws.css';
import '../../css/e/exdbk4uyi.css';
import '../../css/d/dmtlhqthy.css';
import '../../css/b/bm2q5cchj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ucd5nr6yu"/><path class="xvzbg0bws"/><path class="exdbk4uyi"/><path class="dmtlhqthy"/><path class="bm2q5cchj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:align-horizontally"} {...others} />);
}

export default Component;
