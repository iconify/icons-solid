import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/ve18n9sfg.css';
import '../../css/d/dwyc1ouys.css';
import '../../css/w/wdwwrzq5a.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ve18n9sfg"/><path class="dwyc1ouys"/><path class="wdwwrzq5a"/><path class="am7e-zb7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:backup-clock"} {...others} />);
}

export default Component;
