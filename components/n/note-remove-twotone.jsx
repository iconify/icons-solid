import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oosj1nvpy.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/v/v85oihb4h.css';
import '../../css/n/n3qc19bia.css';
import '../../css/u/ug0jeibno.css';
import '../../css/c/cr7a6ubfb.css';
import '../../css/t/trb41ybsn.css';
import '../../css/t/tx4j8cbuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oosj1nvpy"/><g class="fj-6xh4wb"><path class="v85oihb4h"/><path class="n3qc19bia"/></g><path class="ug0jeibno"/><path class="cr7a6ubfb"/><path class="trb41ybsn"/><path class="tx4j8cbuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-remove-twotone"} {...others} />);
}

export default Component;
