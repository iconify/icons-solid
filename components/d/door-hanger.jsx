import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rit15jh4l.css';
import '../../css/e/e6m1jbc1y.css';
import '../../css/t/tcqamsbki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rit15jh4l"/><circle class="e6m1jbc1y"/><line x1="14.25" x2="18" y1="7.25" y2="7.25"/><path class="tcqamsbki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:door-hanger"} {...others} />);
}

export default Component;
