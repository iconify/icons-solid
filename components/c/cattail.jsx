import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qptcgzbjv.css';
import '../../css/h/hsz4nssqr.css';
import '../../css/i/iq1r4zxkt.css';
import '../../css/x/xre9boxnf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qptcgzbjv"/><rect class="hsz4nssqr"/><rect class="iq1r4zxkt"/><path class="xre9boxnf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cattail"} {...others} />);
}

export default Component;
