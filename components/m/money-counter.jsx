import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a6hedgbvq.css';
import '../../css/h/h8ocd4bit.css';
import '../../css/f/fen8jv1af.css';
import '../../css/c/cg4mxub7l.css';
import '../../css/b/b7a7bu_nd.css';
import '../../css/p/p9kljjvxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="a6hedgbvq"/><path class="h8ocd4bit"/><rect class="fen8jv1af"/><circle class="cg4mxub7l"/><circle class="b7a7bu_nd"/><circle class="p9kljjvxj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:money-counter"} {...others} />);
}

export default Component;
