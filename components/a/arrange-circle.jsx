import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dtteekxxi.css';
import '../../css/k/kt72i2bgx.css';
import '../../css/u/u62ew1eqb.css';
import '../../css/f/fn2q7ybcc.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dtteekxxi"/><path class="kt72i2bgx"/><path class="u62ew1eqb"/><path class="fn2q7ybcc"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrange-circle"} {...others} />);
}

export default Component;
