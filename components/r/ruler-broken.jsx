import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/s/s-zxoqbhr.css';
import '../../css/o/o4djvsb-w.css';
import '../../css/g/g466y1bqp.css';
import '../../css/b/blotwac7o.css';
import '../../css/q/qia_wdb_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="s-zxoqbhr"/><path class="o4djvsb-w"/><path class="g466y1bqp"/><path class="blotwac7o"/><path class="qia_wdb_a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ruler-broken"} {...others} />);
}

export default Component;
