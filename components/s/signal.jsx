import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/f_38t5bps.css';
import '../../css/o/okyhixbgj.css';
import '../../css/a/amdrbnbnm.css';
import '../../css/s/swztyac2o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="f_38t5bps"/><path class="okyhixbgj"/><path class="amdrbnbnm"/><path class="swztyac2o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:signal"} {...others} />);
}

export default Component;
