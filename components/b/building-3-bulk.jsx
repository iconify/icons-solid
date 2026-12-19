import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l1_50achg.css';
import '../../css/b/bl82bnbfl.css';
import '../../css/k/kqhyp3bmw.css';
import '../../css/j/jfhgldmgb.css';
import '../../css/e/e1fytibyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="l1_50achg"/><path class="bl82bnbfl"/><path class="kqhyp3bmw"/><path class="jfhgldmgb"/><path class="e1fytibyp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building-3-bulk"} {...others} />);
}

export default Component;
