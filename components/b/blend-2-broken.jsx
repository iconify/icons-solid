import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wibas2ihd.css';
import '../../css/d/dqjjsbcrt.css';
import '../../css/e/emx8vhb7c.css';
import '../../css/b/bk_8fzbzx.css';
import '../../css/p/p6xpoi_-n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wibas2ihd"/><path class="dqjjsbcrt"/><path class="emx8vhb7c"/><path class="bk_8fzbzx"/><path class="p6xpoi_-n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blend-2-broken"} {...others} />);
}

export default Component;
