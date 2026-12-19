import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/u/uq9w5330v.css';
import '../../css/a/agz48nbeh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="uq9w5330v"/><path class="agz48nbeh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-top"} {...others} />);
}

export default Component;
