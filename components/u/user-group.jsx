import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kggaj4cyp.css';
import '../../css/r/rr806d14a.css';
import '../../css/t/tx5f9jz3q.css';
import '../../css/v/vb348t_pg.css';
import '../../css/v/verl3128g.css';
import '../../css/t/t_9-oq9ac.css';
import '../../css/e/eil4tzb8d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="kggaj4cyp"><path class="rr806d14a"/><path class="tx5f9jz3q"/><path class="vb348t_pg"/><path class="verl3128g"/><path class="t_9-oq9ac"/><path class="eil4tzb8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-group"} {...others} />);
}

export default Component;
