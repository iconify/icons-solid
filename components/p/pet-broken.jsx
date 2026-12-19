import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/evm3l0m1u.css';
import '../../css/b/bemx98bbk.css';
import '../../css/r/r02rsmrgl.css';
import '../../css/a/aalg0cg-v.css';
import '../../css/x/xiraujgmm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="evm3l0m1u"/><path class="bemx98bbk"/><path class="r02rsmrgl"/><path class="aalg0cg-v"/><path class="xiraujgmm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pet-broken"} {...others} />);
}

export default Component;
