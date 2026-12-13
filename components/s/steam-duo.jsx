import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/ghefotbkj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/exog093bi.css';
import '../../css/l/lxphwinnh.css';
import '../../css/k/k5as2npqa.css';
import '../../css/s/suk4jl9xc.css';
import '../../css/w/wjb6yoe7v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ghefotbkj secondary"/><g class="dt0cm9dhy primary"><path class="exog093bi"/><path class="lxphwinnh"/><path class="k5as2npqa"/><path class="suk4jl9xc"/><path class="wjb6yoe7v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:steam-duo"} {...others} />);
}

export default Component;
