import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/flmw145rc.css';
import '../../css/x/xdhh-z8tt.css';
import '../../css/v/vfmrxhbif.css';
import '../../css/a/adtjq41ne.css';
import '../../css/o/ox4fezb6r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="flmw145rc"/><path class="xdhh-z8tt"/><path class="vfmrxhbif"/><path class="adtjq41ne"/><path class="ox4fezb6r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:chrome"} {...others} />);
}

export default Component;
