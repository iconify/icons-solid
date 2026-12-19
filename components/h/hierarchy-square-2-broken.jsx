import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0ylfxpfu.css';
import '../../css/e/eqn5eqbat.css';
import '../../css/k/kjzzrobzu.css';
import '../../css/z/z48u92bbh.css';
import '../../css/b/bh1s7_bsz.css';
import '../../css/n/np8ecdcqj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u0ylfxpfu"/><path class="eqn5eqbat"/><path class="kjzzrobzu"/><path class="z48u92bbh"/><path class="bh1s7_bsz"/><path class="np8ecdcqj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-square-2-broken"} {...others} />);
}

export default Component;
