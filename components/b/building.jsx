import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wr91j8b3o.css';
import '../../css/y/yq7fqxabx.css';
import '../../css/o/ov7hcdcig.css';
import '../../css/e/ee0ubhkec.css';
import '../../css/t/t0m7y-b2g.css';
import '../../css/g/ggq93b32u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wr91j8b3o"/><path class="yq7fqxabx"/><path class="ov7hcdcig"/><path class="ee0ubhkec"/><path class="t0m7y-b2g"/><path class="ggq93b32u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building"} {...others} />);
}

export default Component;
