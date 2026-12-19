import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qqr19_ofo.css';
import '../../css/x/xdxehhi7u.css';
import '../../css/j/ji7fxi9jl.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qqr19_ofo"/><path class="xdxehhi7u"/><path class="ji7fxi9jl"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flash-slash-broken"} {...others} />);
}

export default Component;
