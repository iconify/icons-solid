import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/l-xsb405c.css';
import '../../css/j/jt2ksmbzd.css';
import '../../css/u/u0aycmb_l.css';
import '../../css/p/p4j5ydbpy.css';
import '../../css/j/j0kuerltr.css';
import '../../css/e/eocw28k6s.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="l-xsb405c"/><path class="jt2ksmbzd"/><path class="u0aycmb_l"/><path class="p4j5ydbpy"/><path class="j0kuerltr"/><path class="eocw28k6s"/></g><path class="qkllh3m2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-square-twotone"} {...others} />);
}

export default Component;
