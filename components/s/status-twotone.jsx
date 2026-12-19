import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cfiluxden.css';
import '../../css/i/ia8yb7adm.css';
import '../../css/o/o8mkbg58d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="cfiluxden"/><path class="ia8yb7adm"/><path class="o8mkbg58d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:status-twotone"} {...others} />);
}

export default Component;
