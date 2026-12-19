import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-o3k4bsv.css';
import '../../css/c/cudue3b4q.css';
import '../../css/x/xm7dz4b1m.css';
import '../../css/t/t2qg8sbql.css';
import '../../css/z/zjdqqi6cb.css';
import '../../css/u/ur4w2qxuu.css';
import '../../css/m/m6gqrveas.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h-o3k4bsv"/><path class="cudue3b4q"/><path class="xm7dz4b1m"/><path class="t2qg8sbql"/><path class="zjdqqi6cb"/><path class="ur4w2qxuu"/><path class="m6gqrveas"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:task-broken"} {...others} />);
}

export default Component;
