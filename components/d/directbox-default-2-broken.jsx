import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-bm-6g9s.css';
import '../../css/h/hqozsacuq.css';
import '../../css/m/m4d5rvbdn.css';
import '../../css/e/e3zf3bcht.css';
import '../../css/l/l7zr2jilt.css';
import '../../css/n/n8h3tabnl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y-bm-6g9s"/><path class="hqozsacuq"/><path class="m4d5rvbdn"/><path class="e3zf3bcht"/><path class="l7zr2jilt"/><path class="n8h3tabnl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-default-2-broken"} {...others} />);
}

export default Component;
