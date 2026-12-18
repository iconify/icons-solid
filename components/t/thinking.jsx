import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hb9lcvbui.css';
import '../../css/f/f009h8b2j.css';
import '../../css/b/bqx8eybot.css';
import '../../css/a/ab61nhbej.css';
import '../../css/y/yedq1wblh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hb9lcvbui"/><path class="f009h8b2j"/><circle class="bqx8eybot"/><circle class="ab61nhbej"/><path class="yedq1wblh"/><line x1="10" x2="14.5" y1="12.5" y2="11.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:thinking"} {...others} />);
}

export default Component;
