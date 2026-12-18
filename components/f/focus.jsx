import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rd_xfgb2m.css';
import '../../css/m/m64ff0zeb.css';
import '../../css/w/wiaowcbax.css';
import '../../css/f/fl436lbeu.css';
import '../../css/t/ts9lt6bnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rd_xfgb2m"/><path class="m64ff0zeb"/><path class="wiaowcbax"/><path class="fl436lbeu"/><path class="ts9lt6bnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:focus"} {...others} />);
}

export default Component;
