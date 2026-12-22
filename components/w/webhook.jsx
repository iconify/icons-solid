import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/nzwtg4d2x.css';
import '../../css/c/c5kcgybtx.css';
import '../../css/k/knt5-qbsd.css';
import '../../css/n/n1ze0xb8e.css';
import '../../css/b/bnbiqmw-z.css';
import '../../css/o/oqcu7vbju.css';
import '../../css/k/kupn3kbyy.css';
import '../../css/g/gju029b9j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="nzwtg4d2x"/><path class="c5kcgybtx"/><path class="knt5-qbsd"/><path class="n1ze0xb8e"/><path class="bnbiqmw-z"/><path class="oqcu7vbju"/><path class="kupn3kbyy"/><path class="gju029b9j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:webhook"} {...others} />);
}

export default Component;
