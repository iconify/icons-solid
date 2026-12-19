import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zjq7qj9jz.css';
import '../../css/t/t0ci6tboq.css';
import '../../css/a/ayz9frbon.css';
import '../../css/m/mydt7cn4c.css';
import '../../css/g/gjl19fbpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zjq7qj9jz"/><path class="t0ci6tboq"/><path class="ayz9frbon"/><path class="mydt7cn4c"/><path class="gjl19fbpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-favorite-broken"} {...others} />);
}

export default Component;
