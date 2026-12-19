import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jclo0wb0k.css';
import '../../css/p/poal1vbyk.css';
import '../../css/n/njj650bju.css';
import '../../css/t/ti88b1b5q.css';
import '../../css/y/yo_-bkbep.css';
import '../../css/f/f6uxdsbrb.css';
import '../../css/c/cfsb18vxy.css';
import '../../css/u/ujbq_rb_y.css';
import '../../css/d/drm_53bre.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path pathLength="100" class="jclo0wb0k"/><path class="poal1vbyk"/><path class="njj650bju"/><path class="ti88b1b5q"/><path class="yo_-bkbep"/><path class="f6uxdsbrb"/><path class="cfsb18vxy"/><path class="ujbq_rb_y"/><path class="drm_53bre"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bug-broken"} {...others} />);
}

export default Component;
