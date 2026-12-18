import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mjgpoebvm.css';
import '../../css/e/e6de2qbrv.css';
import '../../css/s/s62yg69zz.css';
import '../../css/e/eaxygmb2k.css';
import '../../css/g/g5-34kb_t.css';
import '../../css/r/r-yb2nbpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mjgpoebvm"/><path class="e6de2qbrv"/><path class="s62yg69zz"/><path class="eaxygmb2k"/><path class="g5-34kb_t"/><path class="r-yb2nbpt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:school"} {...others} />);
}

export default Component;
