import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/o96no_9gb.css';
import '../../css/t/tnmv2v99y.css';
import '../../css/k/kw3s7dbtf.css';
import '../../css/x/x1y3ihb9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="o96no_9gb"/><path class="tnmv2v99y"/><path class="kw3s7dbtf"/><path class="x1y3ihb9n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:nfc"} {...others} />);
}

export default Component;
