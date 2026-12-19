import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nhazehttu.css';
import '../../css/u/ug-n6obgo.css';
import '../../css/o/o103l9utr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nhazehttu"/><path class="ug-n6obgo"/><path class="o103l9utr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:text-underline-broken"} {...others} />);
}

export default Component;
