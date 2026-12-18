import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rgxg_pbzj.css';
import '../../css/y/yiytd_sbn.css';
import '../../css/k/kx4eibc-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="rgxg_pbzj"/><path class="yiytd_sbn"/><path class="kx4eibc-x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shield-user"} {...others} />);
}

export default Component;
