import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/il0z-40xd.css';
import '../../css/t/tk4h36tad.css';
import '../../css/p/pbttw0y_d.css';
import '../../css/j/jq_nu4tdo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="il0z-40xd"/><path class="tk4h36tad"/><path class="pbttw0y_d"/><path class="jq_nu4tdo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-5-seconds-broken"} {...others} />);
}

export default Component;
