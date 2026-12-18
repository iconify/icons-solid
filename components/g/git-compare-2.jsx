import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e5v3e4b4n.css';
import '../../css/u/ukbr30wne.css';
import '../../css/p/p6wrr3byh.css';
import '../../css/b/beekrim6l.css';
import '../../css/z/zmhvp7uno.css';
import '../../css/j/jqm6qzgdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e5v3e4b4n"/><path class="ukbr30wne"/><path class="p6wrr3byh"/><path class="beekrim6l"/><path class="zmhvp7uno"/><path class="jqm6qzgdy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:git-compare-2"} {...others} />);
}

export default Component;
