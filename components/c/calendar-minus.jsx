import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t-m70dclu.css';
import '../../css/b/bebge_jnv.css';
import '../../css/l/lhgk7obbn.css';
import '../../css/i/ib419yoka.css';
import '../../css/s/sngkbhxhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="t-m70dclu"/><path class="bebge_jnv"/><path class="lhgk7obbn"/><path class="ib419yoka"/><path class="sngkbhxhb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:calendar-minus"} {...others} />);
}

export default Component;
