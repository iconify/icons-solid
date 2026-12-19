import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t3c36zbqh.css';
import '../../css/l/lb15e_fcf.css';
import '../../css/t/twd34_bjq.css';
import '../../css/z/zm1zb3biu.css';
import '../../css/i/io7crcb_y.css';
import '../../css/a/a_a9llnql.css';
import '../../css/b/bsqtohbkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="t3c36zbqh"/><path class="lb15e_fcf"/><path class="twd34_bjq"/><path class="zm1zb3biu"/><path class="io7crcb_y"/><path class="a_a9llnql"/><path class="bsqtohbkn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-cross-broken"} {...others} />);
}

export default Component;
