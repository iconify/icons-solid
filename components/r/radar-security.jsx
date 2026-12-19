import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1_1ghp_l.css';
import '../../css/o/oh4mirbli.css';
import '../../css/o/o77615sih.css';
import '../../css/p/pttysqb4g.css';
import '../../css/y/yvktv7kuk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u1_1ghp_l"/><path class="oh4mirbli"/><path class="o77615sih"/><path class="pttysqb4g"/><path class="yvktv7kuk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:radar-security"} {...others} />);
}

export default Component;
