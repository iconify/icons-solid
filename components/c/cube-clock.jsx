import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/adm5quhcn.css';
import '../../css/s/sva1m0jvc.css';
import '../../css/c/c_qic1b0e.css';
import '../../css/x/xypw63bkv.css';
import '../../css/v/vjd6jt96g.css';
import '../../css/r/rniv4u9qv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="adm5quhcn"/><path class="sva1m0jvc"/><path class="c_qic1b0e"/><path class="xypw63bkv"/><path class="vjd6jt96g"/><path class="rniv4u9qv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cube-clock"} {...others} />);
}

export default Component;
