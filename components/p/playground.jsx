import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/n/n9nw9v4rd.css';
import '../../css/j/jreiazupz.css';
import '../../css/v/vhmhig4kk.css';
import '../../css/y/y3e0k5p8w.css';
import '../../css/v/v2czhqplq.css';
import '../../css/a/a9yvyto1k.css';
import '../../css/v/vwb74vjuw.css';
import '../../css/t/tslmv3c7t.css';
import '../../css/a/acpwlibhr.css';
import '../../css/l/likis-bju.css';
import '../../css/p/pyu_olbrt.css';
import '../../css/o/oa6rnjkyr.css';
import '../../css/x/xtnpcibme.css';
import '../../css/c/c_99lybes.css';
import '../../css/e/eotttjb0z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="n9nw9v4rd wm-shadow"/><path class="jreiazupz wm-shadow"/><path class="vhmhig4kk"/><path class="y3e0k5p8w"/><path class="v2czhqplq"/><path class="a9yvyto1k"/><path class="vwb74vjuw"/><path class="tslmv3c7t"/><path class="acpwlibhr"/><path class="likis-bju"/><path class="pyu_olbrt"/><path class="oa6rnjkyr"/><path class="wm-shine xtnpcibme"/><path class="c_99lybes wm-deco"/><path class="eotttjb0z wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:playground"} {...others} />);
}

export default Component;
