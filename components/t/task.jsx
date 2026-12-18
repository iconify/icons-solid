import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y2bup4fry.css';
import '../../css/k/ka9grrt-w.css';
import '../../css/p/pj2of6wtd.css';
import '../../css/z/zjdqqi6cb.css';
import '../../css/u/ur4w2qxuu.css';
import '../../css/m/m6gqrveas.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y2bup4fry"/><path class="ka9grrt-w"/><path class="pj2of6wtd"/><path class="zjdqqi6cb"/><path class="ur4w2qxuu"/><path class="m6gqrveas"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:task"} {...others} />);
}

export default Component;
