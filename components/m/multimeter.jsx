import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bxk58dnta.css';
import '../../css/c/c351kabhi.css';
import '../../css/u/uq79wlb_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="bxk58dnta"/><rect class="c351kabhi"/><circle class="uq79wlb_l"/><line x1="12" x2="13.5" y1="15.5" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:multimeter"} {...others} />);
}

export default Component;
