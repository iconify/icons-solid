import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cq65yf49t.css';
import '../../css/a/aly9r3b7w.css';
import '../../css/s/sgv47cccj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cq65yf49t"/><path class="aly9r3b7w"/><path class="sgv47cccj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mirror-broken"} {...others} />);
}

export default Component;
