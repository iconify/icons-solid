import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/hwepm-o_j.css';
import '../../css/u/um0jsq-md.css';
import '../../css/d/d5mwcr-ru.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><g class="n52mgrb1s"><path class="hwepm-o_j"/><path class="um0jsq-md"/><path class="d5mwcr-ru"/></g><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dent-dent-twotone"} {...others} />);
}

export default Component;
