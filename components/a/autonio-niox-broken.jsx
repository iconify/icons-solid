import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/muu0tgb5d.css';
import '../../css/c/c-_xcltsu.css';
import '../../css/b/byok7ebmp.css';
import '../../css/d/d-r9l4d2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="muu0tgb5d"/><path class="c-_xcltsu"/><path class="byok7ebmp"/><path class="d-r9l4d2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:autonio-niox-broken"} {...others} />);
}

export default Component;
