import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a087wxb2r.css';
import '../../css/p/pa3lknbgz.css';
import '../../css/b/bq5gk6b1h.css';
import '../../css/l/l-baveswe.css';
import '../../css/x/x2n0r2bbl.css';
import '../../css/z/zca14tbub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a087wxb2r"/><path class="pa3lknbgz"/><path class="bq5gk6b1h"/><path class="l-baveswe"/><path class="x2n0r2bbl"/><path class="zca14tbub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gps-twotone"} {...others} />);
}

export default Component;
