import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/peq64ub1e.css';
import '../../css/h/hnvjxqqlf.css';
import '../../css/s/sb9wbib8q.css';
import '../../css/w/w5uixeb9y.css';
import '../../css/q/qhfed72fx.css';
import '../../css/z/zgdztj91t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="peq64ub1e"/><path class="hnvjxqqlf"/><path class="sb9wbib8q"/><path class="w5uixeb9y"/><path class="qhfed72fx"/><path class="zgdztj91t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:ticket-percent"} {...others} />);
}

export default Component;
