import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d73v9gb5y.css';
import '../../css/q/q177lwbgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d73v9gb5y"/><path class="q177lwbgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:omega-square-broken"} {...others} />);
}

export default Component;
