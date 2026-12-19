import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1gvnkeuc.css';
import '../../css/s/sphtaub1i.css';
import '../../css/y/yhxvt_bwq.css';
import '../../css/l/l4lojhqug.css';
import '../../css/u/uqj0ppbod.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q1gvnkeuc"/><path class="sphtaub1i"/><path class="yhxvt_bwq"/><path class="l4lojhqug"/><path class="uqj0ppbod"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-add"} {...others} />);
}

export default Component;
