import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zj2v0fbrp.css';
import '../../css/f/fkn669jno.css';
import '../../css/t/t4ycrwbbv.css';
import '../../css/k/khvf6cxyz.css';
import '../../css/n/nhgs4cc9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zj2v0fbrp"/><path class="fkn669jno"/></g><path class="t4ycrwbbv"/><path class="khvf6cxyz"/><path class="nhgs4cc9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-tag-duotone"} {...others} />);
}

export default Component;
