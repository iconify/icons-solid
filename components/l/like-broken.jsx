import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tbvrnsb2f.css';
import '../../css/z/zcg6b8__p.css';
import '../../css/j/jfqlykbcn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tbvrnsb2f"/><path class="zcg6b8__p"/><path class="jfqlykbcn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-broken"} {...others} />);
}

export default Component;
