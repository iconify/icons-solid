import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t3c36zbqh.css';
import '../../css/z/z-yzjzbgp.css';
import '../../css/o/owlhg4w7h.css';
import '../../css/i/io7crcb_y.css';
import '../../css/a/a_a9llnql.css';
import '../../css/b/bsqtohbkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="t3c36zbqh"/><path class="z-yzjzbgp"/><path class="owlhg4w7h"/><path class="io7crcb_y"/><path class="a_a9llnql"/><path class="bsqtohbkn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-timer-broken"} {...others} />);
}

export default Component;
