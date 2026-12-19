import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsn-0ac0q.css';
import '../../css/s/sk2oiu5it.css';
import '../../css/b/b3rek7bnm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rsn-0ac0q"/><path class="sk2oiu5it"/><path class="b3rek7bnm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-top-twotone"} {...others} />);
}

export default Component;
