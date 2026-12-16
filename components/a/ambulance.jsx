import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/f/fdc1vh0is.css';
import '../../css/z/zloe2qbqu.css';
import '../../css/f/ffgc-ibca.css';
import '../../css/m/m0q8smfhq.css';
import '../../css/g/gr9phdbir.css';
import '../../css/l/l6rf_bcgh.css';
import '../../css/j/jskatrbuf.css';
import '../../css/k/k-_osibqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="fdc1vh0is"/><path class="zloe2qbqu"/><path class="ffgc-ibca"/><path class="m0q8smfhq wm-shine"/><path class="gr9phdbir wm-k"/><path class="l6rf_bcgh wm-a"/><path class="jskatrbuf"/><path class="k-_osibqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:ambulance"} {...others} />);
}

export default Component;
