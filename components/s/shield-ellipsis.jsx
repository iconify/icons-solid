import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/reshl9bws.css';
import '../../css/t/tv37aqg9d.css';
import '../../css/w/wfvowt7zv.css';
import '../../css/o/ouw5kpbrn.css';
import '../../css/t/twy58ib0a.css';
import '../../css/s/socgp69xg.css';
import '../../css/e/eadkx8h-i.css';
import '../../css/x/xbko9hb7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="reshl9bws"/><path class="tv37aqg9d"/><path class="wfvowt7zv wm-shine"/><path class="ouw5kpbrn wm-k"/><path class="twy58ib0a wm-a"/><path class="socgp69xg"/><path class="eadkx8h-i"/><path class="wm-shine xbko9hb7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:shield-ellipsis"} {...others} />);
}

export default Component;
