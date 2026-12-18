import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qs-wvlbou.css';
import '../../css/b/bx9bdebjz.css';
import '../../css/b/ba0raib7a.css';
import '../../css/x/xhxd1kq2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qs-wvlbou"/><path class="bx9bdebjz"/><path class="ba0raib7a"/><path class="xhxd1kq2z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-remove"} {...others} />);
}

export default Component;
