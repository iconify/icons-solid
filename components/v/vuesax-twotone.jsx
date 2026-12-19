import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yotz6lbxx.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/z6ailpdzw.css';
import '../../css/k/k43qs0bca.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yotz6lbxx"/><g class="n52mgrb1s"><path class="z6ailpdzw"/><path class="k43qs0bca"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vuesax-twotone"} {...others} />);
}

export default Component;
