import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9-fbbbxk.css';
import '../../css/f/f0jxnpbln.css';
import '../../css/u/uell6gbkb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y9-fbbbxk"/><path class="f0jxnpbln"/><path class="uell6gbkb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:code-broken"} {...others} />);
}

export default Component;
