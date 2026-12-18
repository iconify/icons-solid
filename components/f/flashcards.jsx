import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lrwkgsbgk.css';
import '../../css/a/ac6metorv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="lrwkgsbgk"/><path class="ac6metorv"/><line x1="6.5" x2="11" y1="11.5" y2="11.5"/><line x1="6.5" x2="14.5" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flashcards"} {...others} />);
}

export default Component;
