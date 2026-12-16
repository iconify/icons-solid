import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/brnw3yb8d.css';
import '../../css/i/iti46pajo.css';
import '../../css/z/zbn4oqbvh.css';
import '../../css/e/e7m383bje.css';
import '../../css/n/nu5k4vbtc.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="brnw3yb8d"/><path class="iti46pajo"/><path class="wm-shine zbn4oqbvh"/><path class="e7m383bje wm-k"/><path class="nu5k4vbtc wm-a"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:save-all"} {...others} />);
}

export default Component;
