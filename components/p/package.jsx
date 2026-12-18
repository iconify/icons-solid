import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qswgoe75v.css';
import '../../css/s/sva1m0jvc.css';
import '../../css/o/okgffu_re.css';
import '../../css/t/ts888hz1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qswgoe75v"/><path class="sva1m0jvc"/><path class="okgffu_re"/><path class="ts888hz1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:package"} {...others} />);
}

export default Component;
