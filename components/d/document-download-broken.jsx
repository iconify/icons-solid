import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qqkza4bac.css';
import '../../css/l/lr4lsvblh.css';
import '../../css/z/zoi56mtsx.css';
import '../../css/h/h78l9yg7f.css';
import '../../css/q/q9b3n1ktm.css';
import '../../css/d/djul8m-pv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qqkza4bac"/><path class="lr4lsvblh"/><path class="zoi56mtsx"/><path class="h78l9yg7f"/><path class="q9b3n1ktm"/><path class="djul8m-pv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-download-broken"} {...others} />);
}

export default Component;
