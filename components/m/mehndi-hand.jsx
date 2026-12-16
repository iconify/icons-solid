import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/r-2-wiesh.css';
import '../../css/n/n_iuhccfr.css';
import '../../css/d/drupdcbdb.css';
import '../../css/x/x0dvwqoap.css';
import '../../css/d/dm0un_btz.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="r-2-wiesh"/><path class="n_iuhccfr"/><path class="drupdcbdb wm-shine"/><path class="wm-k x0dvwqoap"/><path class="dm0un_btz wm-a"/><path class="jgtis7b9v wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:mehndi-hand"} {...others} />);
}

export default Component;
