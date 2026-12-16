import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l8802gb_v.css';
import '../../css/i/iuyz0_8ts.css';
import '../../css/q/qc60xutzp.css';
import '../../css/i/itwxl9snt.css';
import '../../css/s/sq73sphmr.css';
import '../../css/j/j17b616ml.css';
import '../../css/o/oz89-gb1x.css';
import '../../css/i/ivytggbzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="l8802gb_v"/><path class="iuyz0_8ts"/><path class="qc60xutzp"/><path class="itwxl9snt wm-shine"/><path class="sq73sphmr wm-k"/><path class="j17b616ml wm-a"/><path class="oz89-gb1x"/><path class="ivytggbzr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:washing-machine"} {...others} />);
}

export default Component;
