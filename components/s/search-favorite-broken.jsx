import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbkv0bh8j.css';
import '../../css/o/ovxtspb2d.css';
import '../../css/y/yih_6o67i.css';
import '../../css/w/w9kh1ac4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tbkv0bh8j"/><path class="ovxtspb2d"/><path class="yih_6o67i"/><path class="w9kh1ac4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-favorite-broken"} {...others} />);
}

export default Component;
