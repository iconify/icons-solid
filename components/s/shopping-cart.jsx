import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/voe2mpb7y.css';
import '../../css/k/kk07vh5bq.css';
import '../../css/n/nsubhubmv.css';
import '../../css/g/g8ul4vbfe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="voe2mpb7y"/><path class="kk07vh5bq"/><path class="nsubhubmv"/><path class="g8ul4vbfe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shopping-cart"} {...others} />);
}

export default Component;
