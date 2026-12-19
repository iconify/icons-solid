import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jrx2_4b2i.css';
import '../../css/s/sabb7lpbm.css';
import '../../css/b/bt50dhe6b.css';
import '../../css/x/x_jwp_bge.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jrx2_4b2i"/><path class="sabb7lpbm"/><path class="bt50dhe6b"/><path class="x_jwp_bge"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-4-broken"} {...others} />);
}

export default Component;
