import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ui2b26b5w.css';
import '../../css/k/kpzwsbhme.css';
import '../../css/f/fa9oatbga.css';
import '../../css/s/sib4j742x.css';
import '../../css/j/jipwl4pgn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ui2b26b5w"/><path class="kpzwsbhme"/><path class="fa9oatbga"/><path class="sib4j742x"/><path class="jipwl4pgn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sun-fog"} {...others} />);
}

export default Component;
