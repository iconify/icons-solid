import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gdlu72wgk.css';
import '../../css/u/u-nla-rff.css';
import '../../css/o/o7hjfebos.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gdlu72wgk"/><path class="u-nla-rff"/><path class="o7hjfebos"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:graph-broken"} {...others} />);
}

export default Component;
