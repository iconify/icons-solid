import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/o0zzmubbr.css';
import '../../css/u/ukhmxn2of.css';
import '../../css/w/wptxrv0cb.css';
import '../../css/u/u80yt5bhp.css';
import '../../css/p/pp3lscbpq.css';
import '../../css/b/b0nzgxbzl.css';
import '../../css/i/ic8--nbfc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="o0zzmubbr"/><path class="ukhmxn2of"/><path class="wptxrv0cb"/><path class="u80yt5bhp"/><path class="pp3lscbpq"/><path class="b0nzgxbzl"/><path class="ic8--nbfc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:buildings"} {...others} />);
}

export default Component;
