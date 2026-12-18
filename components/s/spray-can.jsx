import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/az9d6cbnf.css';
import '../../css/f/f2lhbfdeu.css';
import '../../css/j/jmvp-g6bn.css';
import '../../css/i/i8p7lccjf.css';
import '../../css/b/b2z4584qz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="az9d6cbnf"/><path class="f2lhbfdeu"/><path class="jmvp-g6bn"/><path class="i8p7lccjf"/><path class="b2z4584qz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:spray-can"} {...others} />);
}

export default Component;
