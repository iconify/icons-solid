import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/u/uilgr-blv.css';
import '../../css/x/x4-601ztt.css';
import '../../css/q/qfybojpch.css';
import '../../css/c/cgqe43bjn.css';
import '../../css/i/ijrtv7bgq.css';
import '../../css/a/apiw5qbyf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="uilgr-blv"/><path class="x4-601ztt"/><path class="qfybojpch"/><path class="cgqe43bjn"/><path class="ijrtv7bgq"/><path class="apiw5qbyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:database-arrow-up-duotone"} {...others} />);
}

export default Component;
