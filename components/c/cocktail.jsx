import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_seybbcn.css';
import '../../css/z/zmbzk53jv.css';
import '../../css/e/e6zqdny_f.css';
import '../../css/f/f764yibij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q_seybbcn"/><path class="zmbzk53jv"/><path class="e6zqdny_f"/><path class="f764yibij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cocktail"} {...others} />);
}

export default Component;
