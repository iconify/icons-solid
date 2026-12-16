import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mjhx_yb_c.css';
import '../../css/c/c5ezti3th.css';
import '../../css/l/lbuguu_kh.css';
import '../../css/v/vzq09nbou.css';
import '../../css/f/f5er1zbyw.css';
import '../../css/s/sb0rac0iz.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="mjhx_yb_c"/><path class="c5ezti3th"/><path class="lbuguu_kh"/><path class="vzq09nbou"/><path class="f5er1zbyw"/><path class="sb0rac0iz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"gcp:hyperdisk"} {...others} />);
}

export default Component;
