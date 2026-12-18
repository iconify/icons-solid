import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nzoijikoz.css';
import '../../css/i/ivjvdibka.css';
import '../../css/t/t-wsi0oga.css';
import '../../css/l/lds1rk_0k.css';
import '../../css/k/kgqctubpd.css';
import '../../css/s/s7s7g0bpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nzoijikoz"/><path class="ivjvdibka"/><path class="t-wsi0oga"/><path class="lds1rk_0k"/><path class="kgqctubpd"/><path class="s7s7g0bpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:money-receive"} {...others} />);
}

export default Component;
