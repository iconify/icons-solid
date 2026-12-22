import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lhxf968kn.css';
import '../../css/i/iueak9bhd.css';
import '../../css/i/ipdzw4ggo.css';
import '../../css/k/kyqb7vb1b.css';
import '../../css/q/qwji4w4xv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="lhxf968kn"/><path class="iueak9bhd"/><path class="ipdzw4ggo"/><path class="kyqb7vb1b"/><path class="qwji4w4xv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:map-pin-plus"} {...others} />);
}

export default Component;
