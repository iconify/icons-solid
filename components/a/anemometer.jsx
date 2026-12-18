import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bhjkdtlue.css';
import '../../css/g/gzewpmcnl.css';
import '../../css/e/e3auystyz.css';
import '../../css/s/sjwwlibxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bhjkdtlue"/><circle class="gzewpmcnl"/><path class="e3auystyz"/><line x1="12" x2="12" y1="11.5" y2="20.5"/><line x1="9" x2="15" y1="20.5" y2="20.5"/><path class="sjwwlibxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:anemometer"} {...others} />);
}

export default Component;
