import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rvfm02bjd.css';
import '../../css/z/zrmg6obpw.css';
import '../../css/l/lzwnn5fmy.css';
import '../../css/a/aixssybsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rvfm02bjd"/><path class="zrmg6obpw"/><path class="lzwnn5fmy"/><path class="aixssybsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-3-twotone"} {...others} />);
}

export default Component;
