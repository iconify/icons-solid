import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g03wj9bbw.css';
import '../../css/t/tvq9_-j6h.css';
import '../../css/w/wzle0ygvg.css';
import '../../css/k/klhptgbnu.css';
import '../../css/h/hi-flobpp.css';
import '../../css/r/r6qi7rbpj.css';
import '../../css/l/lms2e_ojd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g03wj9bbw"/><circle class="tvq9_-j6h"/><circle class="wzle0ygvg"/><circle class="klhptgbnu"/><circle class="hi-flobpp"/><circle class="r6qi7rbpj"/><circle class="lms2e_ojd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blur"} {...others} />);
}

export default Component;
