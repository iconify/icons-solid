import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bq93vmbov.css';
import '../../css/q/qo4ujbchl.css';
import '../../css/h/hskkkrb4j.css';
import '../../css/x/xbwcx7bkz.css';
import '../../css/d/ddimwmlbr.css';
import '../../css/s/siizc5eba.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bq93vmbov"/><path class="qo4ujbchl"/><path class="hskkkrb4j"/><path class="xbwcx7bkz"/><path class="ddimwmlbr"/><path class="siizc5eba"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:monitor-mobbile-outline"} {...others} />);
}

export default Component;
