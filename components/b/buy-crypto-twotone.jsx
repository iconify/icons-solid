import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hkcrf_zod.css';
import '../../css/q/qsn4a2beh.css';
import '../../css/l/l5kc6jb4t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hkcrf_zod"/><path class="qsn4a2beh"/><path class="l5kc6jb4t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buy-crypto-twotone"} {...others} />);
}

export default Component;
