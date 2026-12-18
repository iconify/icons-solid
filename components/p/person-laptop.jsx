import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o5-t1_bzs.css';
import '../../css/y/yp7lmebkq.css';
import '../../css/v/vmzkp_btc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="o5-t1_bzs"/><path class="yp7lmebkq"/><line x1="3" x2="21" y1="20.75" y2="20.75"/><circle class="vmzkp_btc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-laptop"} {...others} />);
}

export default Component;
