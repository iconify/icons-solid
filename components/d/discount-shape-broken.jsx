import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kugo-2rps.css';
import '../../css/z/zjl80grzx.css';
import '../../css/z/z9foj0s3t.css';
import '../../css/p/pf19-ggrx.css';
import '../../css/w/wdgva276w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kugo-2rps"/><path class="zjl80grzx"/><path class="z9foj0s3t"/><path class="pf19-ggrx"/><path class="wdgva276w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:discount-shape-broken"} {...others} />);
}

export default Component;
