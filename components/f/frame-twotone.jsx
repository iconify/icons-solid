import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lc41vvbtf.css';
import '../../css/p/puhr7bc9g.css';
import '../../css/p/pxyheqb6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lc41vvbtf"/><path class="puhr7bc9g"/><path class="pxyheqb6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:frame-twotone"} {...others} />);
}

export default Component;
