import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jlartq39y.css';
import '../../css/u/u16emdbif.css';
import '../../css/k/kwsngcbrd.css';
import '../../css/s/s9-evubyt.css';
import '../../css/j/jnzfro71g.css';
import '../../css/j/jwa2c6b6s.css';
import '../../css/l/lp3nd1bbl.css';
import '../../css/v/vvpenm60l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jlartq39y"/><path class="jlartq39y"/><path class="u16emdbif"/><path class="kwsngcbrd"/><path class="s9-evubyt"/><path class="jnzfro71g"/><path class="jwa2c6b6s"/><path class="lp3nd1bbl"/><path class="vvpenm60l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:construction-duotone"} {...others} />);
}

export default Component;
