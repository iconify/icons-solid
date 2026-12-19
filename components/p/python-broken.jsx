import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r12pugxed.css';
import '../../css/c/cmg42h2qh.css';
import '../../css/k/k1sx97bmv.css';
import '../../css/z/zf081iufz.css';
import '../../css/t/tmwx3ibea.css';
import '../../css/g/g-52axbqc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r12pugxed"/><path class="cmg42h2qh"/><path class="k1sx97bmv"/><path class="zf081iufz"/><path class="tmwx3ibea"/><path class="g-52axbqc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:python-broken"} {...others} />);
}

export default Component;
