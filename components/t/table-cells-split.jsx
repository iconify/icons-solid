import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xftrecc6u.css';
import '../../css/c/cebxb_bwv.css';
import '../../css/q/qdfzlgb5t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xftrecc6u"/><line x1="12" x2="12" y1="3.5" y2="20.5"/><line x1="9.5" x2="5.5" y1="12" y2="12"/><path class="cebxb_bwv"/><line x1="14.5" x2="18.5" y1="12" y2="12"/><path class="qdfzlgb5t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table-cells-split"} {...others} />);
}

export default Component;
