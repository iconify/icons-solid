import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r38nbqbqw.css';
import '../../css/l/lr3tdgbzc.css';
import '../../css/f/f_rs6pp2f.css';
import '../../css/k/k187sabpz.css';
import '../../css/j/jj_pmiibo.css';
import '../../css/r/rgb0clbgb.css';
import '../../css/a/aoobnervx.css';
import '../../css/o/oryro0b1d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r38nbqbqw"/><path class="lr3tdgbzc"/><path class="f_rs6pp2f"/><path class="k187sabpz"/><path class="jj_pmiibo"/><path class="rgb0clbgb"/><path class="aoobnervx"/><path class="oryro0b1d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:basket-duotone"} {...others} />);
}

export default Component;
