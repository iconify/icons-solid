import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/idcrfkb7q.css';
import '../../css/r/rh1m5y-uk.css';
import '../../css/k/kq1qcjg9b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="idcrfkb7q"/><path class="rh1m5y-uk"/><line x1="10.25" x2="10.25" y1="9.75" y2="14"/><path class="kq1qcjg9b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:recipe-book"} {...others} />);
}

export default Component;
