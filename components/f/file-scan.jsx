import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/oucq3tiyy.css';
import '../../css/q/qs5rjdbcn.css';
import '../../css/l/l9lv5_bcf.css';
import '../../css/c/caxl_t04z.css';
import '../../css/h/hea7b6nfm.css';
import '../../css/g/gjmucwkqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="oucq3tiyy"/><path class="qs5rjdbcn wm-shine"/><path class="l9lv5_bcf wm-k"/><path class="caxl_t04z wm-a"/><path class="hea7b6nfm"/><path class="gjmucwkqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-scan"} {...others} />);
}

export default Component;
