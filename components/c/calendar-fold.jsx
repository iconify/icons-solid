import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/ln9sgr-ep.css';
import '../../css/a/a7jba06rn.css';
import '../../css/j/j3sakxajk.css';
import '../../css/z/zazfa0uvi.css';
import '../../css/v/v2795_-gp.css';
import '../../css/s/say94ebuu.css';
import '../../css/u/ute31wbiv.css';
import '../../css/t/t11k26b7q.css';
import '../../css/o/oe4rq9krh.css';
import '../../css/l/lvuyodbao.css';
import '../../css/a/amik0ebou.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ln9sgr-ep wm-shadow"/><path class="a7jba06rn wm-k"/><path class="j3sakxajk wm-k"/><path class="wm-k zazfa0uvi"/><path class="v2795_-gp wm-k"/><path class="say94ebuu wm-k"/><path class="ute31wbiv wm-shine"/><path class="t11k26b7q wm-a"/><path class="oe4rq9krh wm-a"/><path class="lvuyodbao wm-k"/><path class="amik0ebou wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:calendar-fold"} {...others} />);
}

export default Component;
