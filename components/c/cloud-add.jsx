import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hb3xgf8da.css';
import '../../css/c/c56piyb8b.css';
import '../../css/z/za-229b7o.css';
import '../../css/e/eia17o8tu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hb3xgf8da"/><path class="c56piyb8b"/><path class="za-229b7o"/><path class="eia17o8tu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-add"} {...others} />);
}

export default Component;
