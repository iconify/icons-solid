import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/z/z068zgbfi.css';
import '../../css/u/uovdrzbeb.css';
import '../../css/x/xtc8shbfg.css';
import '../../css/w/wr34hob6l.css';
import '../../css/b/bisrs353j.css';
import '../../css/z/zul9tq6wu.css';
import '../../css/k/ku8fucbxw.css';
import '../../css/r/rzwyp15fw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="z068zgbfi"/><path class="uovdrzbeb"/><path class="xtc8shbfg"/><path class="wr34hob6l"/><path class="bisrs353j"/><path class="zul9tq6wu"/><path class="ku8fucbxw"/><path class="rzwyp15fw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-remove"} {...others} />);
}

export default Component;
