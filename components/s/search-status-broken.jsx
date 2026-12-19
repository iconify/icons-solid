import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbkv0bh8j.css';
import '../../css/o/ovxtspb2d.css';
import '../../css/n/nia64bbvq.css';
import '../../css/h/hewjrdbvy.css';
import '../../css/w/w9kh1ac4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tbkv0bh8j"/><path class="ovxtspb2d"/><path class="nia64bbvq"/><path class="hewjrdbvy"/><path class="w9kh1ac4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-status-broken"} {...others} />);
}

export default Component;
