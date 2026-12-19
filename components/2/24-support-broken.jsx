import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dcygaabxy.css';
import '../../css/l/lijfjnoqe.css';
import '../../css/d/dao-kpzgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dcygaabxy"/><path class="lijfjnoqe"/><path class="dao-kpzgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:24-support-broken"} {...others} />);
}

export default Component;
