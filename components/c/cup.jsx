import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/b/bh0eqdcek.css';
import '../../css/m/m1y3zt8qe.css';
import '../../css/a/aw7742tpd.css';
import '../../css/c/cs_834b5g.css';
import '../../css/f/ff76b5poo.css';
import '../../css/j/jbq5spz8h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="bh0eqdcek"/><path class="m1y3zt8qe"/><path class="aw7742tpd"/><path class="cs_834b5g"/><path class="ff76b5poo"/><path class="jbq5spz8h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cup"} {...others} />);
}

export default Component;
