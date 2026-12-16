import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/s6q27qb3v.css';
import '../../css/i/ia3xdqbsn.css';
import '../../css/t/tsi161bqh.css';
import '../../css/c/c8vzifbmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="s6q27qb3v"/><path class="ia3xdqbsn wm-k"/><path class="tsi161bqh wm-a"/><path class="c8vzifbmc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:chart-scatter"} {...others} />);
}

export default Component;
