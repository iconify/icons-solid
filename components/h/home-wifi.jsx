import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bt67h6bxf.css';
import '../../css/s/swu8bx9ch.css';
import '../../css/q/qw6bvnbfc.css';
import '../../css/r/r7yeg6bug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bt67h6bxf"/><path class="swu8bx9ch"/><path class="qw6bvnbfc"/><path class="r7yeg6bug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-wifi"} {...others} />);
}

export default Component;
