import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/r/r2byxr6kv.css';
import '../../css/l/lweq95bbt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="r2byxr6kv"/><path class="lweq95bbt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-right-twotone"} {...others} />);
}

export default Component;
