import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5cy-rbvm.css';
import '../../css/l/lhg912b7d.css';
import '../../css/i/it3ac11hs.css';
import '../../css/t/tv99r8-bv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b5cy-rbvm"/><path class="lhg912b7d"/><path class="it3ac11hs"/><path class="tv99r8-bv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gemini-broken"} {...others} />);
}

export default Component;
