import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mos8oxbot.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/g/g6uf5kb_t.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mos8oxbot"/><path class="cqm35ob4n"/><path class="g6uf5kb_t"/><path class="dmnwtybho"/><path class="jkpt-f00q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-rotate-twotone"} {...others} />);
}

export default Component;
